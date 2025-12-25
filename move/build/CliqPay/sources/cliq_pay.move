module cliq_pay::cliq_pay {
    use std::string::{Self, String};
    use std::vector;
    use std::signer;
    use std::error;
    use aptos_framework::account;
    use aptos_framework::event;
    use aptos_framework::timestamp;
    use aptos_framework::coin;
    use aptos_framework::aptos_coin::AptosCoin;
    use aptos_std::table::{Self, Table};

    /// Errors
    const ENOT_MEMBER: u64 = 1;
    const EALREADY_MEMBER: u64 = 2;
    const EGROUP_NOT_FOUND: u64 = 3;
    const EINVALID_AMOUNT: u64 = 4;
    const EINVALID_PARTICIPANTS: u64 = 5;
    const ESETTLEMENT_FAILED: u64 = 6;
    const ENOT_AUTHORIZED: u64 = 7;
    const EALREADY_EXISTS: u64 = 8;
    const EINVALID_PARAM: u64 = 9;

    /// Events
    #[event]
    struct GroupCreated has drop, store {
        group_address: address,
        creator: address,
        name: String,
        description: String,
        timestamp: u64
    }

    #[event]
    struct MemberAdded has drop, store {
        group_address: address,
        member: address,
        nickname: String,
        timestamp: u64
    }

    #[event]
    struct ExpenseAdded has drop, store {
        group_address: address,
        expense_id: u64,
        payer: address,
        amount: u64,
        description: String
    }

    #[event]
    struct DebtSettled has drop, store {
        group_address: address,
        debtor: address,
        creditor: address,
        amount: u64,
        timestamp: u64
    }

    /// Resource to store group state, stored under the *group's unique resource account*
    struct Group has key {
        name: String,
        description: String,
        creator: address,
        members_list: vector<address>,
        expenses_count: u64,
        settlements_count: u64,
        signer_cap: account::SignerCapability,
        
        // Tables for scalable storage
        members: Table<address, Member>,
        expenses: Table<u64, Expense>,
        // Mapping debtor -> creditor -> amount
        balances: Table<address, Table<address, u64>>, 
    }

    struct Member has store, drop {
        addr: address,
        nickname: String,
        joined_at: u64,
        active: bool,
        total_owed: u64,   // How much this member owes others
        total_owing: u64,  // How much others owe this member
    }

    struct Expense has store, drop {
        id: u64,
        description: String,
        amount: u64,
        payer: address,
        participants: vector<address>,
        shares: vector<u64>,
        settled: bool,
        timestamp: u64,
        receipt_hash: vector<u8>, 
    }

    /// Initialize the module (optional if global state needed, but we use per-group resources)
    fun init_module(_deployer: &signer) {}

    /// Create a new group.
    /// This creates a new Resource Account which will hold the Group resource.
    /// This mimics the Factory pattern by creating a new unique address for each group.
    public entry fun create_group(
        creator: &signer,
        name: String,
        description: String,
        creator_nickname: String,
        seed: vector<u8>
    ) {
        assert!(string::length(&name) > 0, error::invalid_argument(EINVALID_PARAM));
        assert!(string::length(&creator_nickname) > 0, error::invalid_argument(EINVALID_PARAM));

        // Create a resource account for the group
        let (group_signer, signer_cap) = account::create_resource_account(creator, seed);
        let group_addr = signer::address_of(&group_signer);

        // Initialize internal tables
        let members_table = table::new();
        let expenses_table = table::new();
        let balances_table = table::new();

        // Add creator as first member
        let creator_addr = signer::address_of(creator);
        let creator_member = Member {
            addr: creator_addr,
            nickname: creator_nickname,
            joined_at: timestamp::now_seconds(),
            active: true,
            total_owed: 0,
            total_owing: 0,
        };
        table::add(&mut members_table, creator_addr, creator_member);
        
        // Initialize balance table for creator
        table::add(&mut balances_table, creator_addr, table::new());

        let members_list = vector::empty();
        vector::push_back(&mut members_list, creator_addr);

        let group = Group {
            name,
            description,
            creator: creator_addr,
            members_list,
            expenses_count: 0,
            settlements_count: 0,
            signer_cap,
            members: members_table,
            expenses: expenses_table,
            balances: balances_table,
        };

        move_to(&group_signer, group);

        event::emit(GroupCreated {
            group_address: group_addr,
            creator: creator_addr,
            name,
            description,
            timestamp: timestamp::now_seconds()
        });

        event::emit(MemberAdded {
            group_address: group_addr,
            member: creator_addr,
            nickname: creator_nickname,
            timestamp: timestamp::now_seconds()
        });
    }

    /// Add a member to the group
    public entry fun add_member(
        admin: &signer,
        group_addr: address,
        new_member_addr: address,
        nickname: String
    ) acquires Group {
        let group = borrow_global_mut<Group>(group_addr);
        let admin_addr = signer::address_of(admin);

        // Authorization: only creator or existing member can add? 
        // Logic from Solidity: creator or "group" (which implies members in some context, but strict ownership in others).
        // Let's allow any active member to add others for now, or restrict to creator.
        // Solidity: addMember is onlyOwner.
        assert!(group.creator == admin_addr, error::permission_denied(ENOT_AUTHORIZED));
        
        assert!(!table::contains(&group.members, new_member_addr), error::already_exists(EALREADY_MEMBER));

        let member = Member {
            addr: new_member_addr,
            nickname,
            joined_at: timestamp::now_seconds(),
            active: true,
            total_owed: 0,
            total_owing: 0,
        };

        table::add(&mut group.members, new_member_addr, member);
        vector::push_back(&mut group.members_list, new_member_addr);
        
        // Init balance table for new member
        table::add(&mut group.balances, new_member_addr, table::new());

        event::emit(MemberAdded {
            group_address: group_addr,
            member: new_member_addr,
            nickname,
            timestamp: timestamp::now_seconds()
        });
    }

    /// Add an expense
    public entry fun add_expense(
        payer: &signer,
        group_addr: address,
        description: String,
        amount: u64,
        participants: vector<address>,
        receipt_hash: vector<u8>
    ) acquires Group {
        let payer_addr = signer::address_of(payer);
        let group = borrow_global_mut<Group>(group_addr);

        assert!(table::contains(&group.members, payer_addr), error::permission_denied(ENOT_MEMBER));
        assert!(amount > 0, error::invalid_argument(EINVALID_AMOUNT));
        let num_participants = vector::length(&participants);
        assert!(num_participants > 0, error::invalid_argument(EINVALID_PARTICIPANTS));

        // Calculate split
        // Note: Simple split logic. Remainder handling is needed.
        let share_per_person = amount / num_participants;
        let remainder = amount % num_participants;

        let shares = vector::empty<u64>();
        let mut_i = 0;
        
        while (mut_i < num_participants) {
            let participant = *vector::borrow(&participants, mut_i);
            assert!(table::contains(&group.members, participant), error::invalid_argument(ENOT_MEMBER));
            
            let share = share_per_person;
            if (mut_i < remainder) {
                share = share + 1;
            };
            vector::push_back(&mut shares, share);
            
            // Update balances: Participant owes Payer
            if (participant != payer_addr) {
                update_debt(group, participant, payer_addr, share);
                
                // Update member stats
                let member_stats = table::borrow_mut(&mut group.members, participant);
                member_stats.total_owed = member_stats.total_owed + share;
                
                let payer_stats = table::borrow_mut(&mut group.members, payer_addr);
                payer_stats.total_owing = payer_stats.total_owing + share;
            };

            mut_i = mut_i + 1;
        };

        let expense_id = group.expenses_count + 1;
        let expense = Expense {
            id: expense_id,
            description,
            amount,
            payer: payer_addr,
            participants,
            shares,
            settled: false,
            timestamp: timestamp::now_seconds(),
            receipt_hash
        };

        table::add(&mut group.expenses, expense_id, expense);
        group.expenses_count = expense_id;

        event::emit(ExpenseAdded {
            group_address: group_addr,
            expense_id,
            payer: payer_addr,
            amount,
            description
        });
    }

    /// Helper to update debt
    fun update_debt(group: &mut Group, debtor: address, creditor: address, amount: u64) {
        let debtor_balances = table::borrow_mut(&mut group.balances, debtor);
        if (!table::contains(debtor_balances, creditor)) {
            table::add(debtor_balances, creditor, 0);
        };
        let current_debt = table::borrow_mut(debtor_balances, creditor);
        *current_debt = *current_debt + amount;
    }

    /// Settle debt (pay back)
    public entry fun settle_debt(
        debtor: &signer,
        group_addr: address,
        creditor: address,
        amount: u64
    ) acquires Group {
        let debtor_addr = signer::address_of(debtor);
        let group = borrow_global_mut<Group>(group_addr);

        let debtor_balances = table::borrow_mut(&mut group.balances, debtor_addr);
        assert!(table::contains(debtor_balances, creditor), error::invalid_argument(ESETTLEMENT_FAILED));
        
        let debt_ref = table::borrow_mut(debtor_balances, creditor);
        assert!(*debt_ref >= amount, error::invalid_argument(EINVALID_AMOUNT));

        // Transfer coins (assuming AptosCoin for now)
        // Note: The debtor must have approved the transfer or simply transfers directly.
        // `coin::transfer` is the standard way.
        coin::transfer<AptosCoin>(debtor, creditor, amount);

        // Update internal accounting
        *debt_ref = *debt_ref - amount;
        
        let debtor_member = table::borrow_mut(&mut group.members, debtor_addr);
        debtor_member.total_owed = debtor_member.total_owed - amount;
        
        let creditor_member = table::borrow_mut(&mut group.members, creditor);
        creditor_member.total_owing = creditor_member.total_owing - amount;
        
        group.settlements_count = group.settlements_count + 1;

        event::emit(DebtSettled {
            group_address: group_addr,
            debtor: debtor_addr,
            creditor,
            amount,
            timestamp: timestamp::now_seconds()
        });
    }

    #[view]
    public fun get_group_name(group_addr: address): String acquires Group {
        borrow_global<Group>(group_addr).name
    }
    
    #[view]
    public fun get_member_balance(group_addr: address, member: address): (u64, u64) acquires Group {
        let group = borrow_global<Group>(group_addr);
        let m = table::borrow(&group.members, member);
        (m.total_owed, m.total_owing)
    }
}
