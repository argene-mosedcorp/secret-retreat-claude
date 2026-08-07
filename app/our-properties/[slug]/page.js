
import {
  PageContainer
} from "./styles.module.css";

import Contents from "./components/contents";

export const runtime = "edge";

export default function OurPropertiesById({ params }) {
 
  return (
    <div className={`${PageContainer}`}>
      <Contents params={params}/>
    </div>
  );
}
