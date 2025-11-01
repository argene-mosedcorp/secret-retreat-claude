"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import {
  ComponentContainer,
  ContentContainer,
  FirstRow,
  SecondRow,
  Heading,
  ProfileCardPhoto,
  ProfileCardTextContainer,
  ProfileCard,
  ProfileCardName,
  ProfileCardPosition,
  ProfileCardBackgroundContainer,
  ProfileCardBackgroundColor,
  ProfilesContainerGrid,
  ProfilesContainerSwiper,
} from "./styles";

import tom_hall_grid from "./images/tom_hall_grid.png";
import gareth_edwards_grid from "./images/gareth_edwards_grid.png";
import stuart_denton_grid from "./images/stuart_denton_grid.png";
import andrew_neophitou_grid from "./images/andrew_neophitou_grid.png";
import rob_lennox_grid from "./images/rob_lennox_grid.png";
import brian_hooper_grid from "./images/brian_hooper_grid.png";
import guy_garrard_grid from "./images/guy_garrard_grid.png";
import nam_le_grid from "./images/nam_le_grid.png";
import greg_rook_grid from "./images/greg_rook_grid.png";
import stuart_foster_grid from "./images/stuart_foster_grid_2.png";
import ian_hay_grid from "./images/ian_hay_grid.png";
import chai_hall from "./images/chai_hall.png";
import daniel_leano from "./images/daniel_leano.png";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

// import DialogProfile from "../dialog-profile";

const profiles = [
  {
    name: "Tom Hall",
    position: "Founder and Chairman",
    bio: `Tom Hall is recognised as one of the world’s leading experts in the field of gaming software, specialising in interactive gaming and the Asia Pacific Region. A regular key note speaker at Gaming Conferences and Investor Forums around the World. Most recently, Hall co-founded Voidbridge Limited a gaming company focussing on slots, table games and card games. A consolidation strategy including the acquisition of social games platform Slotolotto from Peak Games and other category leaders is supplemented with the rolling out of a highly customised suite of social games for real money operators with a focus on mobile channels.
    
    ​<br/><br/>Co-Founder and former CEO of Asianlogic, an Asian-facing gaming group, he remains non-executive Chairman of the Company. Previously listed in the UK, ALOG was taken private in 2009 and has grown to become one of the Top 10 Global online gaming companies with 2000+ staff across 6 countries. He also led Playtech as Group CEO and oversaw the successful floatation of the Company on the UK AIM market in 2005. Playtech is the world’s largest publicly quoted gaming software provider (UK:PTEC). Of Eurasian Hong Kong origin, Tom has been responsible for overseeing global customer growth and the development of customised software solutions for the Asian marketplace. In his roles with Asianlogic and Playtech, he has had considerable dealings with gaming operators and Regulators in both the land based and online sector.
    
    ​<br/><br/>In addition to gaming he leads an Investor Group focussing on digital solutions for the financial services sector, multi-sector asset management platforms, applications and services in the wines and spirits industries and social media and messaging space. From 1995 until he joined Asianlogic and Playtech in 2002, he was Chief Executive Officer of TTR Strategic Holdings Limited (“TTR”), an Asia Paciﬁc focused financial services group and subsequently CEO of its data processing associate – NAV Limited. Prior to that, he worked in Swiss private banking and private client financial services in the UK and Hong Kong. 
    ​
    <br/><br/>Email: tom.hall@paxholdingsltd.com`,
    pic_grid: tom_hall_grid,
  },
  {
    name: "Stuart Denton",
    position: "Board Member",
    bio: `Stuart joined the Group in 2013 from ICAP and earlier Tradition where he was employed as an Interest Rate derivatives broker since 2006. Prior to this Stuart worked in the alcohol industry running South East Asia for William Grant & Sons (Glenfiddich and Grants Whisky) between 2000 – 2005 and earlier National Sales in Lion Nathan Breweries in New Zealand. Stuart has 20 years’ experience in Asia business and strong management, organizational and marketing skills with Bachelor and Honors Masters degrees in Commerce.​

    <br/><br/>Email: stuart.denton@paxholdingsltd.com`,
    pic_grid: stuart_denton_grid,
  },
  {
    name: "Stuart Foster",
    position: "Board Member",
    bio: `After beginning his career in financial services in the UK, Stuart moved to the Isle of Man in 2004. He qualified as a Chartered Certified Accountant in 2007 and was appointed to the board of Peregrine Corporate Services the same year. For the next 12 years Stuart led Peregrine through a period of sustained growth that included the acquisition of several competitors and numerous regulatory changes affecting the Trust and Corporate Services industry. In 2019, Stuart made the decision to leave the financial services industry and put his experience to use in businesses that allow him to follow different passions. As well as his role with PAX, Stuart is also a board member of The Sporting News and an investor in a company distributing zero sugar wine.`,
    pic_grid: stuart_foster_grid,
  },
  // {
  //   name: "Ian Hay",
  //   position: "CFO",
  //   bio: `Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,
  //   pic_grid: ian_hay_grid,
  // },
  {
    name: "Chai Hall",
    position: "Board Member",
    bio: `Chai is a long term HK resident, with a background in psychology & design with a bachelor’s degree from St. Scholastica’s College, Manila. She oversees the Group's charitable and educational sponsorship endeavours. She also manages Pax's HK based F&B operations and Group real estate interior design and renovation projects.`,
    pic_grid: chai_hall,
  },
  {
    name: "Rob Lennox",
    position: "COO",
    bio: `Robert joined the group in 2018 after an eight-year tour of duty with the British military. He served as an Officer with the Infantry and Royal Marines with roles in international liaison, project management and operations, with time spent in the UK, Europe, US, and Afghanistan. He now brings his strong leadership, management and organisational skills to our Asset Management and Real Estate platform teams. He was educated at Blundells, UK and was commissioned as an officer at Sandhurst.​

    <br/><br/>Email: rob.lennox@paxholdingsltd.com​`,
    pic_grid: rob_lennox_grid,
  },
  {
    name: "Daniel Leaño",
    position: "Financial Controller",
    bio: `A Philippine Certified Public Accountant and a lawyer, Daniel initially joined the Group in 2017 as the Finance Manager of the Group’s Manila-based affiliate IT Company, Mosed Corporation. He recently assumed the position as the Group’s Finance Controller in 2024, and concurrently serves as Mosed Corporation’s legal compliance officer since 2019. He started his career as an external auditor in 2012 in one of the “Big 4” Global Auditing Firms, and thereafter held various positions within the finance department of the shared services arm of an oil and gas company based in Norway, before eventually joining the Group.
    <br/><br/>
    He is also a practicing lawyer in the Philippines, mainly focusing on corporate law, taxation, and labor law.
    <br/><br/>
    Email: daniel.leano@paxholdingsltd.com​`,
    pic_grid: daniel_leano,
  },
  {
    name: "Andrew Neophitou",
    position: "Board Advisor - Sports Media",
    bio: `A commercial and intellectual property lawyer, Andrew has worked exclusively in sports marketing, sportsmedia and celebrity management for the past 25 years. He spent five years as Director of Operations of one of Australia’s leading client management companies, Flying Start, which managed the affairs of over 150 Australian Rules Footballers. Flying Start was integral in ensuring the image rights of AFL players were recognised and protected from unauthorised exploitation by instituting and being successful in landmark legal proceedings against the AFL, the sport’s governing body. In 2001 Andrew joined Sports & Entertainment Limited, Australia’s leading sports and entertainment company, as Director of Licensing where, in addition to creating the lucrative licensing and merchandising division for SEL, he managed the affairs of some of Australia’s best-known sports stars including Shane Warne. Andrew is also a co-founder of sports technology brand Concave and is a director of a number of businesses involved in sports, property and entertainment.​`,
    pic_grid: andrew_neophitou_grid,
  },
  {
    name: "Guy Garrard",
    position: "Head of Advisory – Real Estate (Europe)",
    bio: `Guy, 51, is a resident of The Isle of Man and has a long and varied career in both Real Estate Management and commercial and residential property finance. That experience includes senior appointments in major European and US financial Institutions. In the early 1990’s he was instrumental in creating the UK’s very first ‘buy to let’ mortgage financing tool. With an extensive knowledge of the intricacies of the UK and European property market he has over the last 10 years advised on many major real estate acquisitions.​`,
    pic_grid: guy_garrard_grid,
  },
  {
    name: "Greg Rook",
    position: "Head of Advisory – Art and Collectibles",
    bio: `Greg has spent the past 17 years working within the art world. As a successful practising artist he has exhibited internationally and has a unique perspective and access. Greg has also successfully developed and led Fine Art degree programmes for three UK universities and has spent the last seventeen years talking to people about art and their requirements and aspirations for it. He has become expert in assessing needs and identifying burgeoning talent. With an excellent network of current practitioners, curators and gallerists, he has been active in investigating and promoting the best current practice. Greg has his own art consulting company advising on creating and building collections of all sizes.​

    <br/><br/>“There is such an enormous volume of mediocre and derivative art pushed at fairs and available from commercial galleries – art which is just as expensive as genuinely good art but which relies for its interest on a gimmick, or just the display of a little skill – that anybody who does not spend a lot of their time looking at art can be easily confused as to what will really reward years of looking and be a solid, and perhaps spectacular, investment.” Greg Rook – May 2017​`,
    pic_grid: greg_rook_grid,
  },
  {
    name: "Nam Le",
    position:
      "Head of Advisory – US Digital Assets, Pharmaceuticals and Consumer Goods",
      bio: `Nam Le, is a resident of Orange County, California and is both an investor and researcher in several dynamic, exciting business sectors that Pax is researching in more detail. A former, highly successful poker player, he has built proprietary investment and research models in conjunction with his California and Nevada based teams and advises the Group on various US projects.​`,
    pic_grid: nam_le_grid,
  },
  {
    name: "Brian Hooper",
    position: "Asset Management and Real Estate Software Platforms",
    bio:`Brian Hooper brings 20+ years’ experience managing and developing enterprise software platforms for many blue chip companies operating in the gaming and finance sectors. He was Chief Technology Officer for one of Asia’s largest gaming companies and more recently Chief Product Officer for an established European software provider. Brian has a proven track record of delivering complex and challenging projects and brings a wealth of technical and product knowledge to the MyAssets business.`,
     // bio: ``,
    pic_grid: brian_hooper_grid,
  },
  {
    name: "Gareth Edwards",
    position: "Head of Advisory - Digital Marketing",
    bio: `Gareth was in a senior management role at 888.com,the major UK publicly listed gaming operator, as Director of Strategy and Marketing between 2007 and 2013. Another industry veteran, Gareth is known throughout the industry for his innovative approach to marketing and has specialized in building brands/products, establishing and executing successful marketing strategies and delivering high ROI. Gareth joined PAX in 2014 as Group CMO and oversees all digital marketing and promotion for the Groups businesses.​

    <br/><br/>Prior to 888.com he was the COO and CMO at PokerNews (2006-2007) and a business consultant at Mansion, Party Gaming, and Microsoft. He graduated from Bond University, Bond University with a B.IT, Software engineering, Internet Technology, Ecommerce and Marketing and spent 3 years at Bond Wireless before moving into gaming in 2002. He has been filing and selling technology patents since 2003 and was selected as one of the “Top 50 people in Online Gaming” in the Gaming Intelligence 2012 Awards.​
    
    <br/><br/>Gareth currently holds board and consultancy positions across many gaming, gambling, and leisure businesses.​
    
    <br/><br/>Email: gareth.edwards@paxholdingsltd.com​`,
    pic_grid: gareth_edwards_grid,
  },
];

const Team = () => {
  const [mounted, setMounted] = useState(false);
  const [isDialogProfileOpen, setIsDialogProfileOpen] = useState(false);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);


  const toggleDialogProfile = (profile) => {
    
    setProfile(profile)
    setIsDialogProfileOpen((prevOpen) => !prevOpen);
  };


  const displayProfiles = () => {
    return profiles.map((profile, index) => (
      <ProfileCard key={index} onClick={()=> toggleDialogProfile(profile)}>
        <ProfileCardPhoto>
          <Image
            src={profile.pic_grid}
            width="100%"
            height={"auto"}
            alt="profile picture"
          />
        </ProfileCardPhoto>
        <ProfileCardTextContainer>
          <ProfileCardName>{profile.name}</ProfileCardName>
          <ProfileCardPosition>{profile.position}</ProfileCardPosition>
        </ProfileCardTextContainer>
        <ProfileCardBackgroundContainer>
          <ProfileCardBackgroundColor />
        </ProfileCardBackgroundContainer>
      </ProfileCard>
    ));
  };

  const displayProfilesInSwiper = () => {
    return (
      <Swiper
        //slidesPerView={"1"}
        slidesPerView={3}
        centeredSlides={true}
        spaceBetween={20}
        loop={true}
        pagination={{
          clickable: true,
        }}
        // autoplay={{
        //   delay: 5000,
        //   disableOnInteraction: false,
        // }}
        //navigation={true}
        //navigation={{ prevEl: ".arrow-left", nextEl: ".arrow-right" }}

        modules={[Pagination]}
        className=".swiper"
      >
        {profiles.map((profile, index) => (
          <SwiperSlide className=".swiper-slide" key={index} onClick={()=> toggleDialogProfile(profile)}>
            <ProfileCard key={index}>
              <ProfileCardPhoto>
                <Image
                  src={profile.pic_grid}
                  width="100%"
                  height={"auto"}
                  alt="profile picture"
                />
              </ProfileCardPhoto>
              <ProfileCardTextContainer>
                <ProfileCardName>{profile.name}</ProfileCardName>
                <ProfileCardPosition>{profile.position}</ProfileCardPosition>
              </ProfileCardTextContainer>
              <ProfileCardBackgroundContainer>
                <ProfileCardBackgroundColor />
              </ProfileCardBackgroundContainer>
            </ProfileCard>
          </SwiperSlide>
        ))}
      </Swiper>
    );
  };

  return (
    mounted && (
      <ComponentContainer id="the-team">
        {/* <DialogProfile
          profile={profile}
          open={isDialogProfileOpen}
          onClose={() => setIsDialogProfileOpen(false)}
        /> */}

        <ContentContainer>
          <FirstRow>
            <Heading>The Team</Heading>
          </FirstRow>

          <SecondRow>
            <ProfilesContainerGrid>{displayProfiles()}</ProfilesContainerGrid>

            <ProfilesContainerSwiper>
              {displayProfilesInSwiper()}
            </ProfilesContainerSwiper>
          </SecondRow>
        </ContentContainer>
      </ComponentContainer>
    )
  );
};

export default Team;
