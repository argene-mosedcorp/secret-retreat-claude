
import {
  PageContainer
} from "./styles.module.css";

import Contents from "./components/contents";

export default function AboutUs() {
  return (
    <div className={`${PageContainer}`}>
      <Contents/>
    </div>
  );
}
