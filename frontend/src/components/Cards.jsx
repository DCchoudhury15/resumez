import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { UserContext } from "../context/UserContext"
import { cardStyles } from "../assets/dummystyle"
import { Check, Clock, Edit, Trash2 } from "lucide-react"

export const ProfileInfoCard=()=>{
    const navigate =useNavigate()
    const {user, clearUser}=useContext(UserContext)

    const handleLogout =()=>{
        localStorage.clear();
        clearUser();
        navigate('/')
    }
    return(
        user &&(
            <div className={cardStyles.profileCard}>
              <div className={cardStyles.profileInitialsContainer}>
                <span className={cardStyles.profileInitialsText}>
                   {user.name ? user.name.charAt(0).toUpperCase():""}
                </span>

              </div>
              <div>
                <div className={cardStyles.profileName}>
                    {user.name || ""}
                </div>
                <button className={cardStyles.logoutButton}
                onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </div>
        )
    )
}

// ResumeSummaryCard Component
export const ResumeSummaryCard = ({
  title = "Untitled Resume",
  updatedAt = null,
  onSelect,
  onDelete,
  completion = 0,
}) => {
  const edited = updatedAt
    ? new Date(updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : null;
  const status = completion >= 80 ? "Ready to send" : completion >= 40 ? "Taking shape" : "Just started";
  const barColor = completion >= 80 ? "bg-emerald-400" : completion >= 40 ? "bg-violet-400" : "bg-zinc-500";

  return (
    <div
      onClick={onSelect}
      className="group relative flex h-[400px] cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#15121f] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/50"
    >
      {/* A paper sheet that fills in as the resume does */}
      <div className="relative flex-1 overflow-hidden bg-[#1b1727] px-8 pt-8">
        <div className="mx-auto h-full w-full max-w-[240px] rounded-t-md bg-[#f7f4ee] p-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-1deg]">
          <div className="font-serif text-lg leading-tight text-zinc-900 truncate">{title}</div>
          <div className="mt-1 h-1.5 w-16 rounded bg-violet-300" />
          <div className="mt-4 space-y-1.5">
            {[90, 100, 75, 95, 60, 85, 70].map((w, i) => (
              <div key={i} className={`h-1.5 rounded ${i * 14 < completion ? "bg-zinc-400" : "bg-zinc-200"}`} style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="mt-4 flex gap-1">
            {[0, 1, 2].map(i => <div key={i} className={`h-3 w-10 rounded-sm ${completion > 30 + i * 20 ? "bg-violet-200" : "bg-zinc-200"}`} />)}
          </div>
        </div>
        <div className="absolute right-4 top-4 flex gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <button
            onClick={e => { e.stopPropagation(); onSelect && onSelect(); }}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500 text-white hover:bg-violet-400"
            title="Edit"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={e => { e.stopPropagation(); onDelete && onDelete(); }}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-800 text-zinc-300 hover:bg-red-500 hover:text-white"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="border-t border-white/10 p-5">
        <div className="flex items-start justify-between gap-3">
          <h5 className="truncate text-base font-semibold text-white group-hover:text-violet-300">{title}</h5>
          <span className="shrink-0 text-xs font-semibold text-zinc-300">{completion}%</span>
        </div>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
          <div className={`h-full rounded-full transition-all duration-700 ${barColor}`} style={{ width: `${completion}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
          <span>{status}</span>
          {edited && <span className="flex items-center gap-1"><Clock size={12} /> Edited {edited}</span>}
        </div>
      </div>
    </div>
  );
};

export const TemplateCard=({thumbnailImg, isSelected, onSelect})=>{
  return(
    <div className={`group h-auto md:h-[300px] lg:h-[320px] flex flex-col bg-zinc-900 border-2 overflow-hidden
    cursor-pointer transition-colors duration-300 rounded-2xl
    ${isSelected ? 'border-violet-500'
      :'border-zinc-800 hover:border-zinc-600'
    }`}onClick={onSelect}>
          {thumbnailImg ?(
            <div className="relative w-full h-full overflow-hidden">
              <img src ={thumbnailImg ||'/placeholder.svg'}alt="Template Review" className="w-full h-full
              object-cover group-hover:scale-110 transition-transform duration-700"/>
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent
              to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
              {isSelected &&(
                <div className="absolute inset-0 bg-violet-500/10 flex items-center justify-center">
                  <div className="w-16 h-16 bg-violet-500 rounded-full flex items-center justify-center">
                    <Check size={24} className="text-white"/>
                  </div>
                  </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-violet-500/10 to-transparent opacity-0
              group-hover:opacity-100 transition-opacity duration-300">
                </div>

              </div>
          ):(
            <div className="w-full h-[200px] flex items-center flex-col justify-center bg-zinc-950">
              <div className="w-12 h-12 bg-violet-500 rounded-xl flex items-center justify-center mb-3">
                <Edit className="text-white" size={20}/>
              </div>
              <span className="text-zinc-400 font-semibold">
              No Preview
              </span>
             </div>
          )}
    </div>
  )
}