export default function Home() {
  return (
    <main className="min-h-screen p-10 max-w-3xl mx-auto">
      {/* PROFILE SECTION */}
      <section className="flex flex-col items-center text-center gap-4">
        <img
          src="profile.jpeg"
          alt="Profile Picture"
          className="w-40 h-40 rounded-full object-cover"
        />
        <h1 className="text-3xl font-bold">
          Laurendeyn aquino
        </h1>
      </section>

      {/* CONTENT SECTION */}
      <section className="mt-10 space-y-6">
        <div>
          <h2 className="text-xl font-semibold">
            UI/UX vs. Logic?
          </h2>
          <p className="mt-2 text-gray-700">
            I am definitely more drawn to the logic, databases, and authentication.
            While a stunning UI is what invites a user in, the "soul" of a website lies in its logic. To me, a
            "perfect" website is a masterpiece of efficiency where complex data is fetched in milliseconds
            and user states are managed flawlessly. There is something incredibly satisfying about a
            database schema that is perfectly normalized or an authentication flow that is both bulletproof
            and invisible to the user. If the logic is broken, the most beautiful animation in the world just
            feels like a distraction.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Technologies to Learn
          </h2>
          <p className="mt-2 text-gray-700">
           I’m really leaning into Next.js and Tailwind CSS right now. There’s something about the
           "utility-first" workflow in Tailwind that just clicks for me—it makes styling feel less like a chore
           and more like building with LEGO. And Next.js? The way it handles SEO and speed out of the
           box makes it feel like the clear future of the web.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            The "Mystery" Feature
          </h2>
          <p className="mt-2 text-gray-700">
            I’ve always been obsessed with shared cursors and real-time collaboration (like what you see in Figma).
            Seeing someone else’s cursor moving across your screen in real-time feels like magic, but I
            know there’s a massive amount of complex "state syncing" happening behind the scenes. I’d love to
            dive into the sockets and conflict-resolution logic required to build that from scratch.
          </p>
        </div>
      </section>

      {/* DO NOT DELETE THIS */}
      <footer className="mt-16 text-center text-sm text-gray-500">
        This is a sample website - you’ll be building a site like this on our Next.js tutorial.
      </footer>
    </main>
  );
}