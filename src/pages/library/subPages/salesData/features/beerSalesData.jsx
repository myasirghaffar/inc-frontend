import React from "react";
import { TbChartBarPopular } from "react-icons/tb";

const BeerSalesData = () => {
  return (
    <section className="bg-white p-8 md:p-16">
      <div className="bg-white rounded-lg my-8 overflow-hidden max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-[40px] font-semibold mb-8 text-primary">
            Beer Sales Data
          </h2>
          <p className="text-secondary max-w-4xl mx-auto">
            Gain a competitive edge with access to comprehensive sales data.
            This section offers key metrics, market trends, and performance
            insights to help you understand consumer behavior and make
            data-driven decisions.
          </p>
        </div>

        {/* Data Partnership Section */}
        <div className="border rounded-2xl bg-primary p-8 mb-8">
          <div className="flex items-start">
            <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center mr-4 shrink-0">
              <TbChartBarPopular className="text-primary text-xl" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">
                Data Partnership
              </h3>
              <p className="text-sm text-white mt-2 mb-6">
                The American brewing industry begins to rebuild after
                Prohibition, setting the stage for early consolidation, regional
                expansion, and the rise of future brewing giants.
              </p>
              <p className="text-sm text-white mt-2">
                We're partnering with a premier data company to provide
                comprehensive market analysis, sales trends, and consumer
                insights for the brewing industry. This collaboration will offer
                unprecedented access to historical and real-time market data.
              </p>
            </div>
          </div>
        </div>

        {/* Coming Soon Section */}
        <div className="border rounded-2xl p-6 border-l-4 border-primary">
          <div>
            <h3 className="text-2xl font-semibold text-primary mb-4">
              Coming Soon: Interactive Dashboards
            </h3>
            <p className="text-secondary text-sm mb-4">
              Our data partnership will enable interactive visualizations
              including:
            </p>
            <ul className="list-none space-y-2">
              <li className="flex items-start">
                <span className="text-secondary mx-2">•</span>
                <span className="text-secondary text-sm">
                  Historical sales trends by brewery
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary mx-2">•</span>
                <span className="text-secondary text-sm">
                  Market share evolution over time
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary mx-2">•</span>
                <span className="text-secondary text-sm">
                  Regional consumption patterns
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary mx-2">•</span>
                <span className="text-secondary text-sm">
                  Seasonal sales variations
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary mx-2">•</span>
                <span className="text-secondary text-sm">
                  Craft vs. macro market dynamics
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-secondary mx-2">•</span>
                <span className="text-secondary text-sm">
                  Predictive market modeling
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeerSalesData;
