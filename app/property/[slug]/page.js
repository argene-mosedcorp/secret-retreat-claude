
import {
  PageContainer
} from "./styles.module.css";

import Contents from "./components/contents";

export const runtime = "edge";

export default function ContactUs() {
  return (
    <div className={`${PageContainer}`}>
      <Contents/>
    </div>
  );
}
