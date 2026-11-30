import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const stateImages = {
  'Alabama': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Birmingham%2C_Alabama.jpg/960px-Birmingham%2C_Alabama.jpg',
  'Alaska': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Wonder_Lake_and_Denali.jpg/960px-Wonder_Lake_and_Denali.jpg',
  'Arizona': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Canyon_River_Tree_%28165872763%29.jpeg/960px-Canyon_River_Tree_%28165872763%29.jpeg',
  'Arkansas': 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Steamy_Entrance_Springs_on_Cold_Night_in_Hot_Springs_National_Park.jpg/960px-Steamy_Entrance_Springs_on_Cold_Night_in_Hot_Springs_National_Park.jpg',
  'California': '/images/states/ca-hero.jpg',
  'Colorado': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Rocky_Mountain_National_Park_in_September_2011_-_Glacier_Gorge_from_Bear_Lake.JPG/960px-Rocky_Mountain_National_Park_in_September_2011_-_Glacier_Gorge_from_Bear_Lake.JPG',
  'Connecticut': 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Hartford%2C_CT_skyline_%28cropped%29.jpg/960px-Hartford%2C_CT_skyline_%28cropped%29.jpg',
  'Delaware': '/images/states/de-hero.jpg',
  'Florida': '/images/states/fl-hero.jpg',
  'Georgia': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/A2ATL20250614-0721_%28cropped%29.jpg/960px-A2ATL20250614-0721_%28cropped%29.jpg',
  'Hawaii': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/2022_Views_from_Diamond_Head_02.jpg/960px-2022_Views_from_Diamond_Head_02.jpg',
  'Idaho': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Shoshone_Falls%2C_Idaho.jpg/960px-Shoshone_Falls%2C_Idaho.jpg',
  'Illinois': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Millennium_Square%2C_Chicago%2C_Illinois_%289181701264%29.jpg/960px-Millennium_Square%2C_Chicago%2C_Illinois_%289181701264%29.jpg',
  'Indiana': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Indianapolis-motor-speedway-1848561.jpg/960px-Indianapolis-motor-speedway-1848561.jpg',
  'Iowa': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Morning_Skyline_-_Des_Moines%2C_Iowa_-_Winter_on_the_Des_Moines_River_%2824805016620%29_%28cropped%29.jpg/960px-Morning_Skyline_-_Des_Moines%2C_Iowa_-_Winter_on_the_Des_Moines_River_%2824805016620%29_%28cropped%29.jpg',
  'Kansas': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Monument_Rocks.jpg/960px-Monument_Rocks.jpg',
  'Kentucky': 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Mammoth_Cave_Rotunda_%28USGS_Lwt02830%29.jpg/960px-Mammoth_Cave_Rotunda_%28USGS_Lwt02830%29.jpg',
  'Louisiana': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/French_Quarter%2C_looking_north_with_Mississippi_River_to_the_right_2011.jpg/960px-French_Quarter%2C_looking_north_with_Mississippi_River_to_the_right_2011.jpg',
  'Maine': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Acadia_National_Park_02.JPG/960px-Acadia_National_Park_02.JPG',
  'Maryland': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Inner_Harbor_2020.jpg/960px-Inner_Harbor_2020.jpg',
  'Massachusetts': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Faneuil_Hall_%285813514354%29.jpg/960px-Faneuil_Hall_%285813514354%29.jpg',
  'Michigan': 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Mackinac_Bridge_2022.jpg/960px-Mackinac_Bridge_2022.jpg',
  'Minnesota': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/2018_Mall_of_America_01.jpg/960px-2018_Mall_of_America_01.jpg',
  'Mississippi': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Illinois_Monument.jpg/960px-Illinois_Monument.jpg',
  'Missouri': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/St_Louis_night_expblend_cropped.jpg/960px-St_Louis_night_expblend_cropped.jpg',
  'Montana': 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Mountain_Goat_at_Hidden_Lake.jpg/960px-Mountain_Goat_at_Hidden_Lake.jpg',
  'Nebraska': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Chimney_Rock_NE.jpg/960px-Chimney_Rock_NE.jpg',
  'Nevada': '/images/states/nv-hero.jpg',
  'New Hampshire': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Portsmouth%2C_NH.jpg/960px-Portsmouth%2C_NH.jpg',
  'New Jersey': '/images/states/nj-hero.jpg',
  'New Mexico': 'https://upload.wikimedia.org/wikipedia/commons/d/dd/Carlsbad_Interior_Formations.jpg',
  'New York': '/images/states/ny-hero.jpg',
  'North Carolina': 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Biltmore_Estate%2C_Asheville%2C_North_Carolina.jpg/960px-Biltmore_Estate%2C_Asheville%2C_North_Carolina.jpg',
  'North Dakota': 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/View_of_Theodore_Roosevelt_National_Park.jpg/960px-View_of_Theodore_Roosevelt_National_Park.jpg',
  'Ohio': 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Rock_and_Roll_Hall_of_Fame_-_Joy_of_Museums_1.jpg/960px-Rock_and_Roll_Hall_of_Fame_-_Joy_of_Museums_1.jpg',
  'Oklahoma': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Oklahoma_City_skyline_from_drone.jpg/960px-Oklahoma_City_skyline_from_drone.jpg',
  'Oregon': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Crater_Lake_winter_pano2.jpg/960px-Crater_Lake_winter_pano2.jpg',
  'Pennsylvania': '/images/states/pa-hero.jpg',
  'Rhode Island': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Breakers_01.jpg/960px-Breakers_01.jpg',
  'South Carolina': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/East_Battery_Street_Charleston_Aug2010.jpg/960px-East_Battery_Street_Charleston_Aug2010.jpg',
  'South Dakota': 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Mount_Rushmore_detail_view_%28100MP%29.jpg/960px-Mount_Rushmore_detail_view_%28100MP%29.jpg',
  'Tennessee': 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/View_atop_Cliff_Tops_on_Mount_LeConte%2C_GSMNP%2C_TN.jpg/960px-View_atop_Cliff_Tops_on_Mount_LeConte%2C_GSMNP%2C_TN.jpg',
  'Texas': '/images/states/tx-hero.jpg',
  'Utah': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Zion_angels_landing_view.jpg/960px-Zion_angels_landing_view.jpg',
  'Vermont': 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Stowe_VT_1-30-2026a.jpg/960px-Stowe_VT_1-30-2026a.jpg',
  'Virginia': 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/West_Face_of_Mansion%2C_Mount_Vernon%2C_Near_Alexandria%2C_Virginia_%282731038734%29.jpg/960px-West_Face_of_Mansion%2C_Mount_Vernon%2C_Near_Alexandria%2C_Virginia_%282731038734%29.jpg',
  'Washington': 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Space_Needle_2011-07-04.jpg/960px-Space_Needle_2011-07-04.jpg',
  'West Virginia': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/New_River_Gorge_Bridge.jpg/960px-New_River_Gorge_Bridge.jpg',
  'Wisconsin': 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Wisconsin_Dells%2C_Wisconsin.jpg/960px-Wisconsin_Dells%2C_Wisconsin.jpg',
  'Wyoming': 'https://upload.wikimedia.org/wikipedia/commons/7/73/Grand_Canyon_of_yellowstone.jpg',
};

const specificStatesData = [
  { name: 'Texas', desc: "Boost your practice's revenue with expert medical billing services in Texas and achieve 99% accurate claim submissions." },
  { name: 'California', desc: 'Comprehensive medical billing services in California aligned with local payers and Medi-Cal compliance.' },
  { name: 'Florida', desc: 'Dedicated RCM services in Florida designed to accelerate commercial, Medicare, and PIP collections.' },
  { name: 'New York', desc: 'Reliable medical billing services in New York ensuring clean claim processing and state regulatory compliance.' },
  { name: 'New Jersey', desc: 'Optimize revenue cycle management in New Jersey with prompt-pay tracking and minimal denials.' },
  { name: 'Delaware', desc: 'Expert medical billing services in Delaware helping practices maintain 99% clean claim accuracy.' },
  { name: 'Pennsylvania', desc: 'Complete revenue cycle management in Pennsylvania reducing denials and administrative overhead.' },
  { name: 'Nevada', desc: 'Partner with TransMedex in Nevada for up to 30% improvement in net collections.' },
];

const allStatesList = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland',
  'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
];

const statesData = allStatesList.map((stateName) => {
  const specificData = specificStatesData.find((s) => s.name === stateName);
  return {
    name: stateName,
    path: `/states/${stateName.toLowerCase().replace(/\s+/g, '-')}`,
    desc: specificData
      ? specificData.desc
      : `Optimize revenue cycle management with TransMedex medical billing services in ${stateName}—reducing denials and ensuring state payer compliance.`,
    image: stateImages[stateName] || 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=600&q=80',
  };
});

export default function StatesMainPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0B1F2E]">
      <Header />

      {/* Hero */}
      <section className="bg-[#FAF9F6] py-14 sm:py-20 border-b border-[#E2E5E0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-12 items-center gap-10">
          <div className="md:col-span-7">
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0B1F2E] leading-[1.1]">
              Medical billing services across all 50 US states.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#42525E] leading-relaxed max-w-xl">
              From local Medicaid rules and state prompt-pay laws to commercial payer negotiations, our billing teams stay current in every jurisdiction.
            </p>
          </div>
          <div className="md:col-span-5 overflow-hidden rounded-2xl border border-[#E2E5E0] bg-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1024&q=80"
              alt="United States coverage"
              className="w-full h-64 object-cover"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <main className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F2E] mb-3">
              States Served by TransMedex
            </h2>
            <p className="text-[#42525E] text-base leading-relaxed">
              Select your state to explore local payer coverage, compliance support, and dedicated billing workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {statesData.map((state) => (
              <div
                key={state.name}
                onClick={() => navigate(state.path)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(state.path);
                  }
                }}
                className="group editorial-card overflow-hidden flex flex-col cursor-pointer"
              >
                <div className="h-44 overflow-hidden bg-[#F1F3EF]">
                  <img
                    src={state.image}
                    alt={`${state.name} landmark`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-[#0B1F2E] group-hover:text-[#0284C7] transition-colors text-lg font-semibold mb-2">
                    {state.name}
                  </h3>
                  <p className="text-[#42525E] text-sm leading-relaxed mb-5 flex-grow">
                    {state.desc}
                  </p>
                  <span className="text-[#0284C7] font-semibold text-sm flex items-center gap-1.5">
                    Explore {state.name} billing <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
