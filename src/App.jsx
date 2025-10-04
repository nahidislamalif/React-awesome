import { Suspense } from "react";
import Daisy from "./Components/Daisy/Daisy";
import Navbar from "./Components/Navbar/Navbar";
import PricingOption from "./Components/PricingOption/PricingOption";


const pricingPromise = fetch('pricingData.json')
.then(res => res.json())

function App() {
  return (
    <>
      
      <Navbar></Navbar>
      
      {/* <Daisy/> */}

      <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>} >
        <PricingOption pricingPromise={pricingPromise} ></PricingOption>

      </Suspense>

      
    </>
  );
}

export default App;
