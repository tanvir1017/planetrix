import Image from "next/image";

export default function Footer() {
  return (
    <footer className="absolute bottom-0 left-0 right-0 z-50 bg-[rgba(10, 16, 30, 0.1)] backdrop-blur-sm border border-white/10 ">
      <div className="px-[140px]! py-[78px]! flex items-center justify-between ">
        <div className="max-w-lg space-y-6!">
          <Image
            src="/images/planetrix-logo.svg"
            alt="Logo"
            width={369}
            height={100}
          />
          <p>
          Lorem ipsum dolor sit amet consectetur. Fusce sed aliquam amet curabitur eget quam. Tortor nam volutpat tincidunt nibh lacus vitae sed mi. Viverra eu commodo sed sed commodo commodo urna sed.
          </p>
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} Solar System UI. All rights
            reserved.
          </p>
        </div>

        <div className="w-full max-w-36 ">
          <ul className="gap-y-2.5 flex flex-col">
            <li>
              <a href="#">About us</a>
            </li>
            <li>
              <a href="#">Blog</a>
            </li>
            <li>
              <a href="#">Career</a>
            </li>
            <li>
              <a href="#">FAQ</a>
            </li>
            <li>
              <a href="#">Contact us</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
