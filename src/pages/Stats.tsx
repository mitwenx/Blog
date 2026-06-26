import { Map, Bike, Timer } from 'lucide-react';

export function Stats() {
  return (
    <div className="flex flex-col gap-6 font-sans text-sm">
      <div className="border border-neutral-800 bg-neutral-900/40 shadow-sm">
        <div className="bg-neutral-800/80 border-b border-neutral-800 px-3 py-1.5 flex flex-wrap items-center gap-2 text-white font-bold text-sm tracking-wide">
          <span>Cycling Stats</span>
        </div>
        
        <div className="p-4 sm:p-6">
          <p className="text-neutral-500 mb-6 font-mono text-xs">{">"} Last updated: April 10, 2024</p>
          
          <table className="w-full text-left border-collapse font-mono text-sm">
            <tbody>
              <tr className="border-b border-neutral-800/50 hover:bg-neutral-800/30 transition-colors">
                <td className="py-3 text-neutral-300 font-medium flex items-center gap-2">
                  <Map size={16} className="text-neutral-500" />
                  Total Distance
                </td>
                <td className="py-3 text-neutral-400">1,240 km</td>
              </tr>
              <tr className="border-b border-neutral-800/50 hover:bg-neutral-800/30 transition-colors">
                <td className="py-3 text-neutral-300 font-medium flex items-center gap-2">
                  <Bike size={16} className="text-neutral-500" />
                  Total Rides
                </td>
                <td className="py-3 text-neutral-400">48</td>
              </tr>
              <tr className="border-b border-neutral-800/50 hover:bg-neutral-800/30 transition-colors">
                <td className="py-3 text-neutral-300 font-medium flex items-center gap-2">
                  <Timer size={16} className="text-neutral-500" />
                  Total Hours
                </td>
                <td className="py-3 text-neutral-400">56h</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
