// Dark theme: zinc surfaces, one violet accent.
// The resume templates keep their own light paper colors (see infoStyles).

const accentButton = "bg-violet-500 hover:bg-violet-400 text-white font-semibold rounded-xl transition-colors";
const ghostButton = "bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-semibold rounded-xl transition-colors";
const panel = "bg-zinc-900 border border-zinc-800";
const heading = "font-serif text-3xl text-white mb-8";
const item = "relative bg-zinc-950/60 border border-zinc-800 p-6 rounded-2xl";
const textarea = "w-full p-4 bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all outline-none resize-none";

export const landingPageStyles = {
  // Main container
  container: "min-h-screen text-zinc-100",

  // Header styles
  header: "fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800",
  headerContainer: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center",
  logoContainer: "flex items-center gap-3",
  logoIcon: "w-10 h-10 bg-violet-500 rounded-xl flex items-center justify-center",
  logoIconInner: "w-5 h-5 text-white",
  logoText: "text-xl sm:text-2xl font-bold text-zinc-100 tracking-tight",
  mobileMenuButton: "md:hidden p-2 rounded-xl hover:bg-zinc-900 transition-colors",
  mobileMenuIcon: "text-zinc-300",

  // Auth buttons
  desktopAuthButton: `relative px-6 py-2.5 ${accentButton}`,
  desktopAuthButtonText: "relative",
  desktopAuthButtonOverlay: "hidden",
  mobileAuthButton: `w-full px-6 py-3 ${accentButton}`,

  // Mobile menu
  mobileMenu: "md:hidden bg-zinc-950/95 backdrop-blur-lg w-full fixed top-16 left-0 right-0 z-40 border-b border-zinc-800 transition-all duration-300 ease-in-out",
  mobileMenuContainer: "max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-4",
  mobileUserInfo: "flex flex-col gap-4 py-2",
  mobileUserWelcome: "text-zinc-300 font-medium text-center py-2 text-base sm:text-lg",
  mobileDashboardButton: `w-full px-6 py-3 ${accentButton}`,

  // Main content
  main: "pt-24",

  // Hero section
  heroSection: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20",
  heroGrid: "flex flex-wrap justify-between gap-10 lg:gap-12 items-center",
  heroLeft: "space-y-8",
  tagline: "inline-flex items-center gap-2 sm:gap-3 px-4 py-1.5 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-full font-medium text-xs sm:text-sm",
  heading: "text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight",
  headingText: "block text-zinc-100",
  headingGradient: "block text-violet-400",
  description: "text-base sm:text-lg text-zinc-400 leading-relaxed max-w-lg",
  ctaButtons: "flex flex-col sm:flex-row gap-4",

  // Buttons
  primaryButton: `group relative px-8 py-3.5 ${accentButton}`,
  primaryButtonOverlay: "hidden",
  primaryButtonContent: "relative flex items-center gap-2 sm:gap-3",
  primaryButtonIcon: "group-hover:translate-x-1 transition-transform",
  secondaryButton: `px-8 py-3.5 ${ghostButton}`,

  // Stats
  statsContainer: "flex flex-wrap sm:flex-nowrap items-center gap-6 sm:gap-10 pt-6",
  statItem: "text-left",
  statNumber: "text-2xl sm:text-3xl font-bold text-zinc-100",
  statLabel: "text-xs sm:text-sm text-zinc-500",

  // Hero illustration
  heroIllustration: "relative w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto",
  heroIllustrationBg: "",
  heroIllustrationContainer: "relative",

  // SVG styles
  svgContainer: "w-full h-auto max-w-md mx-auto",
  svgRect: "fill-[url(#cardGradient)] stroke-[#27272a] stroke-[2]",
  svgCircle: "fill-[url(#bgGradient)]",
  svgRectPrimary: "fill-[#a1a1aa]",
  svgRectSecondary: "fill-[#71717a]",
  svgRectLight: "fill-[#3f3f46]",
  svgRectSkill: "fill-[#8b5cf6]/60",
  svgAnimatedCircle: "fill-[#8b5cf6] opacity-80",
  svgAnimatedRect: "fill-[#a78bfa] opacity-70",
  svgAnimatedPolygon: "fill-[#52525b] opacity-80",

  // Features section
  featuresSection: "border-t border-zinc-900 py-16 sm:py-24",
  featuresContainer: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8",
  featuresHeader: "text-center mb-12 sm:mb-16",
  featuresTitle: "text-3xl sm:text-4xl font-bold text-zinc-100 mb-4 tracking-tight",
  featuresTitleGradient: "text-violet-400",
  featuresDescription: "text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto",
  featuresGrid: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6",

  // Feature cards
  featureCard: "group relative",
  featureCardHover: "",
  featureCardContent: `relative ${panel} p-6 sm:p-8 rounded-2xl hover:border-zinc-700 transition-colors`,
  featureIconContainer: "w-12 h-12 bg-violet-500/10 border border-violet-500/20 rounded-xl flex items-center justify-center mb-5 text-violet-400",
  featureIcon: "w-6 h-6",
  featureTitle: "text-lg sm:text-xl font-semibold text-zinc-100 mb-2",
  featureDescription: "text-sm sm:text-base text-zinc-400 leading-relaxed",

  // Feature gradients (kept as no-ops so one accent is used everywhere)
  featureCardViolet: "",
  featureCardFuchsia: "",
  featureCardOrange: "",
  featureIconViolet: "",
  featureIconFuchsia: "",
  featureIconOrange: "",

  // CTA section
  ctaSection: "py-16 sm:py-24",
  ctaContainer: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
  ctaCard: "relative",
  ctaCardBg: "",
  ctaCardContent: `relative ${panel} rounded-3xl p-8 sm:p-16`,
  ctaTitle: "text-3xl sm:text-4xl font-bold text-zinc-100 mb-4 tracking-tight",
  ctaTitleGradient: "text-violet-400",
  ctaDescription: "text-base sm:text-lg text-zinc-400 mb-8 max-w-2xl mx-auto",
  ctaButton: `group relative px-10 py-4 text-lg ${accentButton}`,
  ctaButtonOverlay: "hidden",
  ctaButtonText: "relative",

  // Footer
  footer: "border-t border-zinc-900 py-6 sm:py-8",
  footerContainer: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center",
  footerText: "text-sm text-zinc-500",
  footerHeart: "text-violet-400",
  footerLink: "hover:text-violet-400 underline"
};

export const dashboardStyles = {
  // Container
  container: "max-w-6xl mx-auto px-4 sm:px-6 py-12",

  // Header
  headerWrapper: "flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10",
  headerTitle: "font-serif text-4xl sm:text-5xl text-white leading-tight",
  headerSubtitle: "text-zinc-400 mt-1",

  // Create Button
  createButton: "group relative inline-flex items-center rounded-full bg-violet-500 hover:bg-violet-400 px-6 py-3 text-sm font-semibold text-white transition-colors",
  createButtonOverlay: "hidden",
  createButtonContent: "relative flex items-center gap-3",

  // Loading
  spinnerWrapper: "flex justify-center items-center py-12",
  spinner: "animate-spin rounded-full h-10 w-10 border-2 border-zinc-800 border-t-violet-500",

  // Empty State
  emptyStateWrapper: "flex flex-col items-center justify-center py-12 text-center",
  emptyIconWrapper: "bg-violet-500/10 border border-violet-500/20 p-4 rounded-full mb-4",
  emptyTitle: "font-serif text-3xl text-white mb-2",
  emptyText: "text-zinc-400 max-w-md mb-6",

  // Grid
  grid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",

  // New Resume Card
  newResumeCard: "group flex h-[400px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/10 p-6 cursor-pointer transition-colors hover:border-violet-400/60 hover:bg-white/[0.02]",
  newResumeIcon: "w-14 h-14 rounded-full bg-violet-500/15 border border-violet-400/30 flex items-center justify-center mb-5 transition-transform group-hover:scale-110",
  newResumeTitle: "font-serif text-2xl text-white mb-1 text-center",
  newResumeText: "text-sm text-zinc-500 text-center",

  // Modal
  modalHeader: "flex justify-between items-center mb-4",
  modalTitle: "font-serif text-3xl text-white",
  modalCloseButton: "text-zinc-500 hover:text-zinc-300",

  // Delete Confirmation
  deleteIconWrapper: "bg-red-500/10 p-3 rounded-full mb-4",
  deleteTitle: "text-lg font-semibold text-zinc-100 mb-2",
  deleteText: "text-zinc-400 mb-4",
};


export const cardStyles = {
  // ProfileInfoCard styles
  profileCard: "flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-4",
  profileInitialsContainer: "w-8 h-8 bg-violet-500 rounded-full flex items-center justify-center",
  profileInitialsText: "text-sm font-bold text-white",
  profileName: "text-xs font-semibold text-zinc-200 leading-tight",
  logoutButton: "text-zinc-500 text-[11px] leading-tight cursor-pointer hover:text-violet-300 transition-colors",

  // ResumeSummaryCard styles
  resumeCard: `group relative h-[360px] sm:h-[380px] lg:h-[400px] flex flex-col ${panel} rounded-2xl overflow-hidden cursor-pointer transition-colors hover:border-zinc-700`,
  cardBackground: "hidden",
  previewArea: "p-4 sm:p-6 flex-1 relative overflow-hidden",
  emptyPreview: "w-full h-[180px] sm:h-[200px] lg:h-[220px] flex flex-col items-center justify-center rounded-xl bg-zinc-950/60",
  emptyPreviewIcon: "w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center mb-4",
  emptyPreviewText: "text-zinc-200 text-sm font-semibold",
  emptyPreviewSubtext: "text-zinc-500 text-xs mt-1",
  infoArea: "border-t border-zinc-800 p-4 sm:p-5",
  title: "text-sm sm:text-base font-semibold text-zinc-100 truncate mb-2 group-hover:text-violet-400 transition-colors",
  dateInfo: "flex items-center gap-2 text-xs text-zinc-500",

  // Action buttons
  actionOverlay: "absolute inset-4 sm:inset-6 bg-gradient-to-t from-zinc-950/90 via-zinc-950/30 to-transparent flex items-end justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl",
  actionButtonsContainer: "flex gap-3",
  editButton: "group/btn w-11 h-11 flex items-center justify-center bg-violet-500 hover:bg-violet-400 rounded-xl transition-colors",
  deleteButton: "group/btn w-11 h-11 flex items-center justify-center bg-zinc-800 hover:bg-red-500 rounded-xl transition-colors",
  buttonIcon: "text-white",

  // Progress and completion styles
  progressBar: "relative w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden",
  progressFill: "h-full rounded-full transition-all duration-700 ease-out relative overflow-hidden",
  progressGlow: "hidden",
  progressIndicator: "hidden",
  completionStatus: "flex justify-between items-center mt-2",
  statusText: "text-xs font-medium text-zinc-500",
  percentageText: "text-xs font-semibold text-zinc-300",

  // Completion indicator
  completionIndicator: "absolute top-4 right-4 z-10 flex items-center gap-2 px-3 py-1.5 bg-zinc-950/90 border border-zinc-800 rounded-full",
  completionDot: "w-2.5 h-2.5 rounded-full flex items-center justify-center",
  completionDotInner: "hidden",
  completionPercentageText: "text-xs font-semibold text-zinc-300",

  // Completion color classes
  completionHigh: "from-emerald-500 to-emerald-500",
  completionMedium: "from-amber-500 to-amber-500",
  completionLow: "from-zinc-500 to-zinc-500",

  // TemplateCard styles
  templateCard: "relative rounded-xl overflow-hidden transition-all duration-300 cursor-pointer border border-zinc-800",
  templateCardSelected: "ring-2 ring-violet-500",
  templateCardDefault: "hover:border-zinc-600",
  templateDesign: "relative h-full w-full aspect-[4/5]",
  templateOverlay: "absolute inset-0 bg-zinc-950/10",
  selectionIndicator: "absolute top-4 right-4 z-20",
  selectionCircle: "w-8 h-8 bg-violet-500 rounded-full flex items-center justify-center",
  selectionIcon: "text-white",
  templateHoverEffect: "absolute inset-0 bg-black/10 opacity-0 hover:opacity-100 transition-opacity duration-300",
  templateName: "text-sm font-medium text-zinc-200",
  emptyTemplate: "relative h-full w-full rounded-xl overflow-hidden",
  emptyTemplateIcon: "p-3 bg-zinc-900 rounded-full",
  emptyTemplateText: "text-xs text-zinc-400 mt-1"
};

export const authStyles = {
  container: `w-[90vw] md:w-[400px] p-8 ${panel} rounded-2xl`,
  headerWrapper: "text-center mb-8",
  title: "text-2xl font-bold text-zinc-100 mb-2",
  subtitle: "text-zinc-400",
  form: "space-y-6",
  errorMessage: "text-red-400 text-sm font-medium bg-red-500/10 border border-red-500/20 px-4 py-3 rounded-xl",
  submitButton: `w-full py-3.5 ${accentButton}`,
  switchText: "text-center text-sm text-zinc-400",
  switchButton: "font-semibold text-violet-400 hover:text-violet-300 transition-colors",
  signupContainer: `w-[90vw] md:w-[400px] p-8 ${panel} rounded-2xl overflow-hidden`,
  signupTitle: "text-2xl font-bold text-zinc-100 mb-2",
  signupSubtitle: "text-zinc-400",
  signupForm: "space-y-4",
  signupSubmit: `w-full py-3.5 ${accentButton}`,
  signupSwitchButton: "font-semibold text-violet-400 hover:text-violet-300 transition-colors"
};

export const shimmerStyle = `
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }
  
  @keyframes flow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  
  @keyframes bubble {
    0% { transform: translateY(0) scale(1); opacity: 0.7; }
    50% { transform: translateY(-10px) scale(1.1); opacity: 0.9; }
    100% { transform: translateY(0) scale(1); opacity: 0.7; }
  }
  
  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 20px rgba(139, 92, 246, 0.15); }
    50% { box-shadow: 0 0 40px rgba(139, 92, 246, 0.3); }
  }
  
  .animate-shimmer {
    animation: shimmer 2s infinite;
  }
  
  .animate-flow {
    animation: flow 4s infinite linear;
  }
  
  .animate-bubble {
    animation: bubble 2s infinite ease-in-out;
  }
  
  .animate-pulse-glow {
    animation: pulse-glow 2s infinite;
  }
`
// Common Styles
export const commonStyles = {
  trashButton: "absolute top-4 right-4 p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors",
  addButtonBase: "flex items-center gap-3 px-5 py-2.5 text-white font-semibold rounded-xl transition-colors",
};

// AdditionalInfoForm Styles
export const additionalInfoStyles = {
  container: "p-8",
  heading,
  sectionHeading: "text-lg font-semibold text-zinc-200 mb-6 flex items-center gap-2",
  dotViolet: "w-2 h-2 bg-violet-500 rounded-full",
  dotOrange: "w-2 h-2 bg-violet-300 rounded-full",
  languageItem: item,
  interestItem: "relative",
  addButtonLanguage: "bg-violet-500 hover:bg-violet-400",
  addButtonInterest: "bg-violet-500 hover:bg-violet-400",
};

// CertificationInfoForm Styles
export const certificationInfoStyles = {
  container: "p-8",
  heading,
  item,
  addButton: "bg-violet-500 hover:bg-violet-400",
};

// ContactInfoForm Styles
export const contactInfoStyles = {
  container: "p-8",
  heading,
};

// EducationDetailsForm Styles
export const educationDetailsStyles = {
  container: "p-8",
  heading,
  item,
  addButton: "bg-violet-500 hover:bg-violet-400",
};

// ProfileInfoForm Styles
export const profileInfoStyles = {
  container: "p-8",
  heading,
  textarea,
};

// ProjectDetailForm Styles
export const projectDetailStyles = {
  container: "p-8",
  heading,
  item,
  textarea,
  addButton: "bg-violet-500 hover:bg-violet-400",
};

// SkillsInfoForm Styles
export const skillsInfoStyles = {
  container: "p-8",
  heading,
  item,
  addButton: "bg-violet-500 hover:bg-violet-400",
};

// WorkExperienceForm Styles
export const workExperienceStyles = {
  container: "p-8",
  heading,
  item,
  textarea,
  addButton: "bg-violet-500 hover:bg-violet-400",
};

export const containerStyles = {
  main: "max-w-6xl mx-auto px-4 sm:px-6 py-8",
  header: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/5 pb-6 mb-6",
  grid: "grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-6",
  formContainer: "bg-[#15121f] border border-white/10 rounded-2xl overflow-hidden self-start",
  previewContainer: "sticky top-24 bg-[#1b1727] border border-white/10 rounded-2xl overflow-hidden p-5",
  previewInner: "w-full max-w-[800px] mx-auto",
  modalContent: "w-[90vw] h-[80vh]",
  pdfPreview: "w-full p-4 flex justify-center",
  hiddenThumbnail: "bg-white shadow-lg max-w-[400px] mx-auto"
};

const smallButton = "flex items-center gap-2 px-3 sm:px-4 py-2 font-semibold rounded-xl transition-colors text-sm";
const stepButton = "flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 font-semibold rounded-xl transition-colors text-sm";

export const buttonStyles = {
  theme: `${smallButton} bg-zinc-800 text-zinc-200 hover:bg-zinc-700`,
  delete: `${smallButton} bg-zinc-800 text-red-400 hover:bg-red-500/15`,
  download: `${smallButton} bg-zinc-800 text-emerald-400 hover:bg-emerald-500/15`,
  back: `${stepButton} bg-zinc-800 text-zinc-200 hover:bg-zinc-700`,
  save: `${stepButton} bg-zinc-800 text-zinc-200 hover:bg-zinc-700`,
  next: `${stepButton} bg-violet-500 hover:bg-violet-400 text-white`,
  modalAction: `${stepButton} bg-violet-500 hover:bg-violet-400 text-white`
};

export const statusStyles = {
  completionBadge: "inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-medium text-zinc-400",
  modalBadge: "inline-flex items-center gap-2 bg-violet-500/15 px-3 py-1 rounded-full text-sm font-medium text-violet-300",
  error: "flex items-center gap-3 text-sm font-medium text-amber-300 bg-amber-500/10 border border-amber-500/20 px-4 py-3 rounded-xl mb-4"
};

export const iconStyles = {
  pulseDot: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse"
};

export const inputStyles = {
  wrapper: "mb-6 group",
  label: "block text-sm font-medium text-zinc-300 mb-2 group-focus-within:text-violet-400 transition-colors",
  inputContainer: focused => `relative flex items-center bg-zinc-950 border px-4 py-3 rounded-xl transition-all duration-200 ${focused
    ? 'border-violet-500 ring-2 ring-violet-500/20'
    : 'border-zinc-800 hover:border-zinc-700'}`,
  inputField: "w-full bg-transparent outline-none text-zinc-100 placeholder-zinc-500",
  toggleButton: "text-zinc-500 hover:text-violet-400 transition-colors p-1 rounded-lg hover:bg-zinc-800",
};

export const photoSelectorStyles = {
  container: "flex justify-center mb-8",
  hiddenInput: "hidden",
  placeholder: hovered => `relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center bg-zinc-950 border-2 border-dashed border-zinc-700 rounded-full cursor-pointer transition-colors duration-300 ${hovered ? 'hover:border-violet-500' : ''}`,
  cameraButton: "absolute -bottom-2 -right-2 w-11 h-11 flex items-center justify-center bg-violet-500 hover:bg-violet-400 text-white rounded-full transition-colors",
  previewWrapper: "relative group",
  previewImageContainer: hovered => `w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-zinc-800 transition-colors duration-300 ${hovered ? 'group-hover:border-violet-500' : ''}`,
  previewImage: "w-full h-full object-cover cursor-pointer",
  overlay: "absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center",
  actionButton: (bg, hoverBg, textColor) => `w-10 h-10 flex items-center justify-center bg-${bg} text-${textColor} rounded-full hover:bg-${hoverBg} transition-all`,
};

export const titleInputStyles = {
  container: "flex items-center gap-3",
  titleText: "font-serif text-3xl sm:text-4xl text-white",
  editButton: "p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition-colors group",
  editIcon: "w-5 h-5 text-zinc-400 group-hover:text-violet-400 transition-colors",
  inputField: focused => `text-lg sm:text-xl font-semibold bg-transparent outline-none text-zinc-100 border-b-2 pb-2 transition-colors duration-300 ${focused ? 'border-violet-500' : 'border-zinc-700'}`,
  confirmButton: "p-2 rounded-xl bg-violet-500 hover:bg-violet-400 text-white transition-colors",
};

export const modalStyles = {
  overlay: "fixed inset-0 flex items-center justify-center w-full h-full bg-black/70 backdrop-blur-sm z-50",
  container: "relative flex flex-col bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 max-w-[95vw] max-h-[95vh]",
  header: "flex items-center justify-between p-6 border-b border-zinc-800",
  title: "text-xl font-semibold text-zinc-100",
  actionButton: "flex items-center gap-2 px-5 py-2.5 bg-violet-500 hover:bg-violet-400 text-white font-semibold rounded-xl transition-colors mr-12",
  closeButton: "absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-100 rounded-xl transition-colors z-10",
  body: "flex-1 overflow-y-auto"
};

export const infoStyles = {
  // Progress
  progressWrapper: "w-20 h-2 rounded-full bg-gray-200",
  progressBar: color => `h-full rounded-full transition-all`,

  // ActionLink
  actionWrapper: "flex items-center gap-3",
  actionIconWrapper: "w-6 h-6 flex items-center justify-center rounded-full",
  actionLink: "text-sm font-medium underline cursor-pointer break-all text-gray-600 hover:text-emerald-600 transition-colors",

  // CertificationInfo
  certContainer: "mb-4",
  certTitle: "text-base font-semibold text-gray-900",
  certRow: "flex items-center gap-2 mt-1",
  certYear: bgColor => `text-xs font-bold text-white px-3 py-1 rounded-lg`,
  certIssuer: "text-sm text-gray-600 font-medium",

  // ContactInfo
  contactRow: "flex items-center gap-3 mb-3",
  contactIconWrapper: "w-8 h-8 flex items-center justify-center rounded-lg",
  contactText: "flex-1 text-sm font-medium break-all text-gray-700",

  // EducationInfo
  eduContainer: "mb-5",
  eduDegree: "text-base font-semibold pb-2 text-gray-900",
  eduInstitution: "text-sm text-gray-700 font-medium",
  eduDuration: "text-xs text-gray-500 font-medium italic mt-1",

  // Language/Skill Info
  infoRow: "flex items-center justify-between mb-3",
  infoLabel: "text-sm font-semibold text-gray-900",

  // Links
  linkRow: "flex items-center space-x-1 hover:text-blue-600",

  // ProjectInfo
  projectContainer: "mb-5",
  projectTitle: isPreview => `${isPreview ? 'text-sm' : 'text-base'} font-semibold text-gray-900`,
  projectDesc: "text-sm text-gray-600 mt-1 leading-relaxed",
  projectLinks: "flex items-center gap-4 font-medium mt-3",

  // RatingInput
  ratingWrapper: "flex gap-2 cursor-pointer",
  ratingDot: "w-4 h-4 rounded transition-all hover:scale-110",

  // SkillSection
  skillGrid: "grid grid-cols-2 gap-x-6 gap-y-2 mb-5",

  // WorkExperience
  workContainer: "mb-6",
  workHeader: "flex items-start justify-between mb-2",
  workCompany: "text-base font-semibold pb-2 text-gray-900",
  workRole: "text-base font-medium text-gray-700",
  workDuration: color => `text-sm font-bold italic`,
  workDesc: "text-sm text-gray-600 font-medium leading-relaxed"
};