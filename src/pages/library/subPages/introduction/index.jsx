import IntroContent from "./features/IntroContent";
import IntroCards from "./features/IntroCard";
import IntroDetail from "./features/IntroDetail";
import IntroCondition from "./features/IntroCondition";
import Banner from "../../../../components/banner";

const Introduction = () => {
  return (
    <div>
      <Banner
        tagLine={`Introduction`}
        title={`Your Gateway to Brewing Knowledge & Legacy`}
        pageName={`Introduction`}
      />
      <IntroContent />
      <IntroCards />
      <IntroDetail />
      <IntroCondition />
    </div>
  );
};

export default Introduction;
