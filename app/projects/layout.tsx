import CaseStudyNav from '@/components/layout/CaseStudyNav'
import LightExperience from '@/components/layout/LightExperience'
export default function ProjectsLayout({children}:{children:React.ReactNode}){
 return <div className="light-home project-experience relative min-h-screen bg-[#080808] grain"><LightExperience /><CaseStudyNav />{children}</div>
}
