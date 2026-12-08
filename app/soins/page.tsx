import Soins from "@/components/Soins"; // adapte le chemin

export const revalidate = 60; // rafraîchit les données toutes les 60 s

export default function SoinsPage() {
  return (
    <main className="pt-24">
      <Soins />
    </main>
  );
}