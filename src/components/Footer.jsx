export default function Footer() {
  return (
    <footer
      className="text-center py-10 px-6"
      style={{ background: "#3D2B1A", color: "rgba(255,255,255,0.7)" }}
    >
      <div
        className="font-playfair text-xl mb-2"
        style={{ color: "#F0C98A" }}
      >
        Mama Banji Cafe & Tea Corner
      </div>
      <p className="text-sm">
        Bundi, Rajasthan &nbsp;|&nbsp; Pyaar se banaya, dil se parosa
      </p>
      <p className="text-xs mt-4 opacity-40">
        &copy; {new Date().getFullYear()} Mama Banji Cafe. Sab haq surakshit
        hain.
      </p>
    </footer>
  );
}
