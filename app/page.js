import Image from "next/image";
import styles from "./page.module.css";
import Banner from "./components-index/banner";
import SpecialFeatures from "./components-index/special-features";
import Accomodations from "./components-index/accomodations";
import Team from "./components-index/team";

export default function Home() {
  return (
    <div>
      
      {/* <Team /> */}
      <Banner />
      <SpecialFeatures />
      <Accomodations />
    </div>
  );
}
