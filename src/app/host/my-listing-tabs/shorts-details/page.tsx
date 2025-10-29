"use client";
import Image from "next/image";
const Req = () => {
   return (
      <div className="container mx-auto mt-6 mb-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 justify-between">
                           <div>
                              <h6 className="text-[24px] font-semibold">
                                 Short Preview </h6>
                               
                           </div>
         
                           <div>
                              <input type="file" className="primary-btn"/>
                           </div>
                        </div>
               
            <div className=" card max-w-[380px]  mx-auto relative overflow-hidden rounded-[16px]">
               <div>
                  
                  <Image className="w-full h-[520px] object-cover object-center rounded-[16px]" src="/product.png" alt="Icon" width={305} height={520} />
               </div>
               <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
                  <div className="flex items-center gap-2 absolute left-4 bottom-4">
                     <div>
                        <Image className="w-[40px] h-[40px] object-cover object-center rounded-full" src="/product.png" alt="Icon" width={40} height={40} />
                     </div>
                     <div>
                        <h6 className="text-base font-semibold text-white">Seaside Serenity Villa</h6>
                        <p className="text-sm text-white gap-0.5 flex items-center"><i><Image className="w-[17px] h-[14px]" src="/eye-icon.svg" alt="Icon" width={17} height={14} /></i><span></span> 600 views </p>
                     </div>
                  </div>
               </div>
            </div>
         
      </div>
   );
};

export default Req;
