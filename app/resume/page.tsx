import ResumeSection from '@/components/resume';
import resumeData from '@/data/resume';

const data = resumeData;




export default function Page() {
  return <ResumeSection data={data} />;
}
