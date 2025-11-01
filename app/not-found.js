// app/not-found.js

import Link from 'next/link';
import styles from "./not-found.module.css"
import Error404 from './error-404';

export default function NotFound() {
  return (
    <Error404/>
  );
}



// export default function NotFound() {
//   return (
//     <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '70vh', padding: "0 20px"}}>
//       <div className={styles.header}>404</div>
//       <div className={styles.subtitle}>NOTHING WAS FOUND</div>
//       <div className={styles.message}>The page you are looking for might have been removed, had its name changed
//       or is temporarily unavailable. <span className={styles.link}><Link href="/">Return to homepage </Link></span></div>
      
//         {/* <a style={{ color: 'blue', textDecoration: 'underline' }}>Go back home</a> */}
     
//     </div>
//   );
// }
