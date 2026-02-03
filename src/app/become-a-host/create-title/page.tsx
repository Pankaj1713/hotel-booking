"use client";

import { APIS } from "@/api/endPoints";
import { getAPI, putAPI } from "@/api/services";
import HostHeader from "@/components/common/Header-host";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const TITLE_LIMIT = 50;
const DESC_LIMIT = 200;

export default function CreateTitle() {
  const router = useRouter();

  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const type = searchParams.get("type");

  useEffect(() => {
    const getPropertyDetail = async () => {
      try {
        const res = await getAPI(`${APIS.GET_MY_PROPERTIES}?propertyId=${id}`);
        setTitle(res?.data?.title);
        setDescription(res?.data?.description);
      } catch (error) {
        console.error(error);
      }
    };
    if (id) {
      getPropertyDetail();
    }
  }, [id]);

  const handleNext = async () => {
    const payload = {
      propertyId: id,
      title,
      description,
      stepCount: 7,
    };

    try {
      const res = await putAPI(APIS.UPDATE_PROPERTY, payload);

      if (type) {
        router.back();
      } else {
        router.push(`/become-a-host/pricing?id=${id}`);
      }
    } catch (error) {
      console.error("Failed to submit title", error);
    }
  };

  const handleBack = (): void => {
    router.back();
  };

  return (
    <div>
      <HostHeader onSaveExit={handleNext} />

      <div className="container mx-auto">
        <div className="flex">
          {/* LEFT */}
          <div className="w-full xl:w-[55%] relative">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">
                {id ? "Edit" : "Create"} a title for your listing?
              </h2>

              <p className="mb-8 light-text-color leading-6">
                Catch guest&apos;s attention with a listing title that
                highlights what makes your place special. This cannot be your
                business name.
              </p>

              {/* TITLE */}
              <div>
                <input
                  className="form-control"
                  placeholder="Enter title"
                  type="text"
                  value={title}
                  maxLength={TITLE_LIMIT}
                  onChange={(e) => setTitle(e.target.value)}
                />

                <p
                  className={`font-medium text-end mt-2 ${
                    title?.length === TITLE_LIMIT
                      ? "text-red-500"
                      : "text-gray-500"
                  }`}
                >
                  {title?.length}/{TITLE_LIMIT}
                </p>
              </div>

              {/* DESCRIPTION */}
              <div className="mt-10">
                <h5 className="text-[20px] font-bold">
                  Describe your place to guests
                </h5>

                <p className="mt-5 light-text-color leading-6">
                  Write a quick summary of your place. Highlight what is special
                  about your space and how you will interact with guests. Do not
                  include business name or contact information.
                </p>
              </div>

              <div className="mt-6">
                <textarea
                  className="form-control textarea"
                  placeholder="Type here..."
                  value={description}
                  maxLength={DESC_LIMIT}
                  onChange={(e) => setDescription(e.target.value)}
                />

                <p
                  className={`font-medium text-end mt-2 ${
                    description?.length === DESC_LIMIT
                      ? "text-red-500"
                      : "text-gray-500"
                  }`}
                >
                  {description?.length}/{DESC_LIMIT}
                </p>
              </div>
            </div>

            {/* FOOTER */}
            <div className="sticky xl:absolute bottom-0 left-0 right-0 pb-8 bg-white pr-0 xl:pr-16">
              <div className="border-t border-color-2 pt-4 flex justify-between items-center">
                <Button
                  onClick={handleBack}
                  variant="transparent"
                  className="flex items-center gap-5"
                >
                  <Image
                    src="/chevron-arrow-black-left.svg"
                    alt="Back"
                    width={7}
                    height={11}
                  />
                  Back
                </Button>

                <Button
                  className="flex items-center gap-5"
                  onClick={handleNext}
                  variant="primary"
                  disabled={!title || !description}
                  type="submit"
                >
                  {type ? " Save" : " Next"}
                  <Image
                    src="/chevron-arrow-white-right.svg"
                    alt="Next"
                    width={7}
                    height={11}
                  />
                </Button>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-[45%] hidden xl:flex">
            <Image
              src="/step-eight-img.png"
              alt="Preview"
              className="w-full h-[calc(100vh-90px)] object-cover object-center"
              width={614}
              height={1024}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
