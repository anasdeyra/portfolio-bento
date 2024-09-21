export default function Navbar() {
  return (
    <nav className="font-medium">
      <ul className="flex gap-x-20 items-center">
        <li className="mr-20">
          <a className="font-black text-4xl" href="/about">
            Deyra
          </a>
        </li>
        <li>
          <a href="/contact">About</a>
        </li>
        <li>
          <a href="/contact">Projects</a>
        </li>
        <li>
          <a href="/contact">Contacts</a>
        </li>
        <li className="ml-auto">
          <a
            className="bg-accent text-background px-8 py-[14px] rounded-full"
            href="/"
          >
            Reach out
          </a>
        </li>
      </ul>
    </nav>
  );
}
