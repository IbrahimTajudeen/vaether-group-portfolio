import ContactSection from '@/components/contact';
import contactData from '@/data/contact';

const data = contactData;

export default function Page() {
  return <ContactSection data={data} />;
}
