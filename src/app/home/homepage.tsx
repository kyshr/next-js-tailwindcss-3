export default function Homepage() {
  return (
    <div>
      <div className="flex flex-col md:flex-row mx-auto items-center justify-center max-w-[1152px] mt-4 px-4 gap-[72px]">
        <div className="flex flex-col gap-[24px] md:w-1/2">
          <div className="flex items-center gap-2">
            <p className="text-gray-600">Recognized by the community</p>
          </div>

          <h2 className="text-5xl font-semibold leading-[1.1] ">
            Award-winning technology, built for security and scale
          </h2>

          <p className="text-gray-600 text-base">
            With a strong open-source foundation, active AuthZen membership, and
            multiple industry awards, Cerbos has been recognized as a secure and
            reliable authorization software since 2019.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 md:w-1/2">
          <div className="flex flex-col items-center text-center p-3">
            <img
              src="/assets/LaurelWreath.png"
              alt="Laurel Wreath"
              className="h-[80px]"
            />
            <p className="mt-4 text-gray-700 text-[13px]">
              Hackernoon Startup Awards 2025
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-3">
            <img
              src="/assets/Laurel Wreath Icon 3.png"
              alt="Laurel Wreath"
              className="h-[80px]"
            />
            <p className="mt-4 text-gray-700 text-[13px]">
              Startups 100 Index 2025
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-3">
            <img
              src="/assets/Laurel Wreath Icon 2.png"
              alt="Laurel Wreath"
              className="h-[80px]"
            />
            <p className="mt-4 text-gray-700 text-[13px]">
              API World 2025 Awards
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-3">
            <img
              src="/assets/Laurel Wreath Icon 4.png"
              alt="Laurel Wreath"
              className="h-[80px]"
            />
            <p className="mt-4 text-gray-700 text-[13px]">
              Intellyx Digital Innovator 2023
            </p>
          </div>
        </div>
      </div>
      <div className="flex mx-auto justify-center mt-[48px] text-gray-600">
        <p>Integrations with the industry leading technologies</p>
      </div>
    </div>
  );
}
