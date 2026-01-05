"use client";

import React from "react";
import { MessageSquare, Receipt, Gift, CheckCircle2, MoreHorizontal, User, Sparkles } from "lucide-react";
import { CliqCard } from "@/components/ui/CliqCard";

interface Activity {
  id: string;
  type: "bill" | "settlement" | "gift" | "mystery";
  user: string;
  content: string;
  points: number;
  time: string;
  isVerified?: boolean;
}

const mockActivities: Activity[] = [
  { id: "1", type: "settlement", user: "JessicaM", content: "settled their part of 'Team Lunch'", points: 100, time: "2m ago" },
  { id: "2", type: "gift", user: "DevonK", content: "sent a gift to 3 members", points: 150, time: "15m ago" },
  { id: "3", type: "bill", user: "Alex_T", content: "raised a new bill: 'Napa AirBnB'", points: 5, time: "1h ago", isVerified: true },
  { id: "4", type: "mystery", user: "Influencer_Official", content: "launched a Mystery Box giveaway!", points: 100, time: "3h ago", isVerified: true },
];

export const CliqueFeed: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Active Bill Tracking */}
      <CliqCard status="pending" className="border-neon-gold/20">
         <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
               <div className="h-10 w-10 rounded-xl bg-neon-gold/10 flex items-center justify-center">
                  <Receipt className="h-5 w-5 text-neon-gold" />
               </div>
               <div>
                  <h4 className="font-bold text-sm">Dinner at Luigi&apos;s</h4>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Raised by You • 150 MOVE</p>
               </div>
            </div>
            <div className="text-right">
               <div className="text-xs font-black text-neon-gold">WAITING</div>
               <div className="text-[10px] text-white/30 font-bold uppercase tracking-widest">2/5 Paid</div>
            </div>
         </div>
         
         {/* Real-time Progress Bar */}
         <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-neon-gold transition-all duration-1000" style={{ width: '40%' }} />
         </div>
         
         <div className="mt-4 flex justify-between items-center">
            <div className="flex -space-x-2">
               {[1, 2].map(i => <div key={i} className="h-6 w-6 rounded-full border border-dark-bg bg-neon-mint flex items-center justify-center"><CheckCircle2 className="h-3 w-3 text-dark-bg" /></div>)}
               {[1, 2, 3].map(i => <div key={i} className="h-6 w-6 rounded-full border border-dark-bg bg-white/10 flex items-center justify-center"><User className="h-3 w-3 text-white/20" /></div>)}
            </div>
            <button className="text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">Nudge All</button>
         </div>
      </CliqCard>

      {/* Activity Stream */}
      <div className="space-y-4">
         <h3 className="px-2 text-xs font-black text-white/30 uppercase tracking-[0.2em]">Recent Activity</h3>
         {mockActivities.map((activity) => (
           <div key={activity.id} className="flex items-start space-x-4 p-4 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all cursor-pointer group">
              <div className={`mt-1 h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                activity.type === 'settlement' ? 'bg-neon-mint/10 text-neon-mint' :
                activity.type === 'gift' ? 'bg-neon-violet/10 text-neon-violet' :
                activity.type === 'bill' ? 'bg-neon-cyan/10 text-neon-cyan' : 'bg-neon-gold/10 text-neon-gold'
              }`}>
                 {activity.type === 'settlement' && <CheckCircle2 className="h-5 w-5" />}
                 {activity.type === 'gift' && <Gift className="h-5 w-5" />}
                 {activity.type === 'bill' && <Receipt className="h-5 w-5" />}
                 {activity.type === 'mystery' && <Sparkles className="h-5 w-5" />}
              </div>
              
              <div className="flex-grow min-w-0">
                 <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm">@{activity.user}</span>
                    {activity.isVerified && <div className="h-3 w-3 bg-neon-cyan rounded-full flex items-center justify-center"><CheckCircle2 className="h-1.5 w-1.5 text-dark-bg" /></div>}
                 </div>
                 <p className="text-sm text-white/60 truncate">{activity.content}</p>
                 <div className="mt-1 flex items-center space-x-3">
                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{activity.time}</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${
                      activity.points > 100 ? 'text-neon-gold' : 'text-neon-mint'
                    }`}>+{activity.points} Points</span>
                 </div>

                 {/* Feature 1: Movement Blockchain Verification Badge */}
                 {(activity.type === 'settlement' || activity.type === 'bill') && (
                   <div className="mt-3 flex items-center space-x-2 rounded-lg bg-white/5 border border-white/5 px-2 py-1 w-fit group/tx hover:border-neon-mint/30 transition-colors">
                      <div className="flex h-4 w-4 items-center justify-center rounded-full bg-neon-mint/20">
                         <CheckCircle2 className="h-2.5 w-2.5 text-neon-mint" />
                      </div>
                      <span className="text-[9px] font-black text-neon-mint uppercase tracking-tighter">Verified on Movement</span>
                      <div className="h-3 w-px bg-white/10" />
                      <a 
                        href={`https://explorer.movementnetwork.xyz/txn/0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[9px] font-mono text-white/30 hover:text-white transition-colors"
                      >
                         0x{Math.random().toString(16).slice(2, 6)}...{Math.random().toString(16).slice(2, 6)}
                      </a>
                   </div>
                 )}
              </div>

              <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2">
                 <MoreHorizontal className="h-4 w-4 text-white/40" />
              </button>
           </div>
         ))}
      </div>
    </div>
  );
};
