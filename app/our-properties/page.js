
import {
  PageContainer
} from "./styles.module.css";

import Contents from "./components/contents";

export default function OurProperties() {
  return (
    <div className={`${PageContainer}`}>
      <Contents/>
    </div>
  );
}
