import {
  X,
  MapPin,
  Users,
  CalendarDays,
  Megaphone
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface BottomMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function BottomMenu({ open, onClose }: BottomMenuProps) {
  const navigate = useNavigate();

  if (!open) return null;

  const options = [
    { icon: MapPin, label: "Mi local de votación", path: "/local-votacion" },
    { icon: Users, label: "Miembros de mesa", path: "/miembro-mesa" },
    { icon: CalendarDays, label: "Calendario electoral", path: "/calendar" },
    { icon: Megaphone, label: "Reportar incidencia", path: "/verificador" },
  ];

  const handleSelect = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50">
      {/* Fondo oscurecido */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Contenedor del menú */}
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-xl p-6 animate-slide-up">
        <h2 className="text-lg font-semibold mb-4 text-neutral-900">
          Acciones rápidas
        </h2>

        <div className="space-y-3">
          {options.map(({ icon: Icon, label, path }) => (
            <button
              key={path}
              type="button"
              onClick={() => handleSelect(path)}
              className="w-full flex items-center justify-between py-2 text-left active:scale-[0.98] transition"
            >
              <div className="flex items-center gap-3">
                <Icon size={22} className="text-neutral-700" />
                <span className="text-neutral-800">{label}</span>
              </div>
              <span className="text-neutral-400 text-xl">›</span>
            </button>
          ))}
        </div>

        {/* Botón cerrar */}
        <button
          type="button"
          className="
            mt-6 w-full py-3 flex items-center justify-center gap-2
            bg-neutral-100 rounded-xl text-neutral-700
            hover:bg-neutral-200 active:scale-[0.98]
            transition
          "
          onClick={onClose}
        >
          <X size={20} />
          Cerrar
        </button>
      </div>
    </div>
  );
}
