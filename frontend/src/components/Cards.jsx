import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { UserContext } from "../context/UserContext"
import { cardStyles } from "../assets/dummystyle"
import { Award, Check, Clock, Edit, Trash2, TrendingUp, Zap } from "lucide-react"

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
  createdAt = null,
  updatedAt = null,
  onSelect,
  onDelete,
  completion = 85,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const formattedCreatedDate = createdAt
    ? new Date(createdAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    : "—";

  const formattedUpdatedDate = updatedAt
    ? new Date(updatedAt).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
    : "—";

  const getCompletionColor = () => {
    if (completion >= 90) return cardStyles.completionHigh;
    if (completion >= 70) return cardStyles.completionMedium;
    return cardStyles.completionLow;
  };

  const getCompletionIcon = () => {
    if (completion >= 90) return <Award size={12} />;
    if (completion >= 70) return <TrendingUp size={12} />;
    return <Zap size={12} />;
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (onDelete) onDelete();
  };

  const generateDesign = () => {
    const colors = [
      "from-zinc-900 to-zinc-900",
      "from-zinc-900 to-zinc-950",
      "from-zinc-950 to-zinc-900"
    ];
    return colors[title.length % colors.length];
  };

  const designColor = generateDesign();

  return (
    <div
      className={cardStyles.resumeCard}
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Completion indicator */}
      <div className={cardStyles.completionIndicator}>
        <div className={`${cardStyles.completionDot} bg-gradient-to-r ${getCompletionColor()}`}>
          <div className={cardStyles.completionDotInner} />
        </div>
        <span className={cardStyles.completionPercentageText}>{completion}%</span>
        {getCompletionIcon()}
      </div>

      {/* Preview area */}
      <div className={`${cardStyles.previewArea} bg-gradient-to-br ${designColor}`}>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className={cardStyles.emptyPreviewIcon}>
            <Edit size={24} className="text-violet-400" />
          </div>
          <span className={cardStyles.emptyPreviewText}>{title}</span>
          <span className={cardStyles.emptyPreviewSubtext}>
            {completion === 0 ? "Start building" : `${completion}% completed`}
          </span>

          {/* Mini resume sections indicator */}
          <div className="mt-4 flex gap-2">
            {['Profile', 'Work', 'Skills', 'Edu'].map((section, i) => (
              <div
                key={i}
                className={`px-2 py-1 text-xs rounded-md ${i < Math.floor(completion / 25)
                  ? 'bg-violet-500/15 text-violet-300 font-medium'
                  : 'bg-zinc-800 text-zinc-500'
                  }`}
              >
                {section}
              </div>
            ))}
          </div>
        </div>

        {/* Hover overlay with action buttons */}
        {isHovered && (
          <div className={cardStyles.actionOverlay}>
            <div className={cardStyles.actionButtonsContainer}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (onSelect) onSelect();
                }}
                className={cardStyles.editButton}
                title="Edit"
              >
                <Edit size={18} className={cardStyles.buttonIcon} />
              </button>
              <button
                onClick={handleDeleteClick}
                className={cardStyles.deleteButton}
                title="Delete"
              >
                <Trash2 size={18} className={cardStyles.buttonIcon} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Info area */}
      <div className={cardStyles.infoArea}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h5 className={cardStyles.title}>{title}</h5>
            <div className={cardStyles.dateInfo}>
              <Clock size={12} />
              <span>Created At: {formattedCreatedDate}</span>
              <span className="ml-2">Updated At: {formattedUpdatedDate}</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="relative w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${getCompletionColor()} rounded-full transition-all duration-700 ease-out relative overflow-hidden`}
            style={{ width: `${completion}%` }}
          >
            
          </div>
          <div
            className={`absolute top-0 h-full w-4 bg-gradient-to-r from-transparent to-white/50 blur-sm transition-all duration-700`}
            style={{ left: `${Math.max(0, completion - 2)}%` }}
          ></div>
        </div>

        {/* Completion status */}
        <div className="flex justify-between items-center mt-2">
          <span className="text-xs font-medium text-zinc-500">
            {completion < 50 ? "Getting Started" : completion < 80 ? "Almost There" : "Ready to Go!"}
          </span>
          <span className="text-xs font-semibold text-zinc-300">{completion}% Complete</span>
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