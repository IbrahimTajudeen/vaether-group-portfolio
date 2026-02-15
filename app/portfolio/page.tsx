import PortfolioSection from '@/components/portfolio';
import portfolioData from '@/data/portfolio';

const data = portfolioData;



export default function Page() {
  return <PortfolioSection data={data} />;
}
