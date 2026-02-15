import ServicesSection from '@/components/services';
import servicesData from '@/data/services';

const data = servicesData;
export default function Page() {
  return <ServicesSection data={data} />;
}
