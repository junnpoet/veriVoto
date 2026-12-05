import ipsosLogo from "../../../assets/images/encuestadoras/ipsos.jpg";
import datumLogo from "../../../assets/images/encuestadoras/datum.png";
import cpiLogo from "../../../assets/images/encuestadoras/cpi.png";
import iepLogo from "../../../assets/images/encuestadoras/iep.jpg";
import cesarAcunaImg from "../../../assets/images/candidates-2/César_Acuña_Peralta.jpg";
import keikoFujimoriImg from "../../../assets/images/candidates-2/Keiko_Fujimori_2_(cropped).jpg";
import barnecheaImg from "../../../assets/images/candidates-2/Barnechea.jpg";
import lopezChauImg from "../../../assets/images/candidates-2/Alfonso_López-Chau.jpg";
import molinelliImg from "../../../assets/images/candidates-2/120px-Fiorella_Mollinelli.jpg";
import appLogo from "../../../assets/images/partidos/Alianza_para_el_Progreso_Peru.svg.png";
import fpLogo from "../../../assets/images/partidos/Fe_en_el_Perú_(logo).svg.png";
import apLogo from "../../../assets/images/partidos/Acción_Popular.png";
import avanzaPaisLogo from "../../../assets/images/partidos/Avanza_Pais.png";
import ahoraNacionLogo from "../../../assets/images/partidos/Ahora_Nación.jpg";

export interface Candidato {
  nombre: string;
  partido: string;
  porcentaje: number;
  imagenUrl: string;
  partidoLogoUrl: string;
}

export interface Encuesta {
  id: string;
  encuestadora: string;
  logoUrl: string;
  fecha: string;
  muestra: number;
  margenError: string;
  candidatos: Candidato[];
}

export const encuestasData: Encuesta[] = [
  {
    id: "ipsos-nov-2025",
    encuestadora: "Ipsos Perú",
    logoUrl: ipsosLogo,
    fecha: "Noviembre 2025",
    muestra: 1500,
    margenError: "±2.5%",
    candidatos: [
      {
        nombre: "César Acuña",
        partido: "Alianza para el Progreso",
        porcentaje: 28.5,
        imagenUrl: cesarAcunaImg,
        partidoLogoUrl: appLogo
      },
      {
        nombre: "Keiko Fujimori",
        partido: "Fuerza Popular",
        porcentaje: 24.3,
        imagenUrl: keikoFujimoriImg,
        partidoLogoUrl: fpLogo
      },
      {
        nombre: "Alfredo Barnechea",
        partido: "Acción Popular",
        porcentaje: 18.7,
        imagenUrl: barnecheaImg,
        partidoLogoUrl: apLogo
      },
      {
        nombre: "Alfonso López Chau",
        partido: "Avanza País",
        porcentaje: 12.4,
        imagenUrl: lopezChauImg,
        partidoLogoUrl: avanzaPaisLogo
      },
      {
        nombre: "Fiorella Molinelli",
        partido: "Ahora Nación",
        porcentaje: 8.6,
        imagenUrl: molinelliImg,
        partidoLogoUrl: ahoraNacionLogo
      },
      {
        nombre: "Otros candidatos",
        partido: "Varios partidos",
        porcentaje: 7.5,
        imagenUrl: "https://i.pravatar.cc/150?img=70",
        partidoLogoUrl: "https://img.icons8.com/fluency/48/question-mark.png"
      }
    ]
  },
  {
    id: "datum-nov-2025",
    encuestadora: "Datum Internacional",
    logoUrl: datumLogo,
    fecha: "Noviembre 2025",
    muestra: 1200,
    margenError: "±2.8%",
    candidatos: [
      {
        nombre: "César Acuña",
        partido: "Alianza para el Progreso",
        porcentaje: 26.8,
        imagenUrl: cesarAcunaImg,
        partidoLogoUrl: appLogo
      },
      {
        nombre: "Keiko Fujimori",
        partido: "Fuerza Popular",
        porcentaje: 25.1,
        imagenUrl: keikoFujimoriImg,
        partidoLogoUrl: fpLogo
      },
      {
        nombre: "Alfredo Barnechea",
        partido: "Acción Popular",
        porcentaje: 19.3,
        imagenUrl: barnecheaImg,
        partidoLogoUrl: apLogo
      },
      {
        nombre: "Alfonso López Chau",
        partido: "Avanza País",
        porcentaje: 13.2,
        imagenUrl: lopezChauImg,
        partidoLogoUrl: avanzaPaisLogo
      },
      {
        nombre: "Fiorella Molinelli",
        partido: "Ahora Nación",
        porcentaje: 9.1,
        imagenUrl: molinelliImg,
        partidoLogoUrl: ahoraNacionLogo
      },
      {
        nombre: "Otros candidatos",
        partido: "Varios partidos",
        porcentaje: 6.5,
        imagenUrl: "https://i.pravatar.cc/150?img=70",
        partidoLogoUrl: "https://img.icons8.com/fluency/48/question-mark.png"
      }
    ]
  },
  {
    id: "cpi-oct-2025",
    encuestadora: "CPI",
    logoUrl: cpiLogo,
    fecha: "Octubre 2025",
    muestra: 1800,
    margenError: "±2.3%",
    candidatos: [
      {
        nombre: "Keiko Fujimori",
        partido: "Fuerza Popular",
        porcentaje: 27.2,
        imagenUrl: keikoFujimoriImg,
        partidoLogoUrl: fpLogo
      },
      {
        nombre: "César Acuña",
        partido: "Alianza para el Progreso",
        porcentaje: 25.9,
        imagenUrl: cesarAcunaImg,
        partidoLogoUrl: appLogo
      },
      {
        nombre: "Alfredo Barnechea",
        partido: "Acción Popular",
        porcentaje: 20.4,
        imagenUrl: barnecheaImg,
        partidoLogoUrl: apLogo
      },
      {
        nombre: "Alfonso López Chau",
        partido: "Avanza País",
        porcentaje: 11.8,
        imagenUrl: lopezChauImg,
        partidoLogoUrl: avanzaPaisLogo
      },
      {
        nombre: "Fiorella Molinelli",
        partido: "Ahora Nación",
        porcentaje: 8.3,
        imagenUrl: molinelliImg,
        partidoLogoUrl: ahoraNacionLogo
      },
      {
        nombre: "Otros candidatos",
        partido: "Varios partidos",
        porcentaje: 6.4,
        imagenUrl: "https://i.pravatar.cc/150?img=70",
        partidoLogoUrl: "https://img.icons8.com/fluency/48/question-mark.png"
      }
    ]
  },
  {
    id: "iep-oct-2025",
    encuestadora: "IEP",
    logoUrl: iepLogo,
    fecha: "Octubre 2025",
    muestra: 1400,
    margenError: "±2.6%",
    candidatos: [
      {
        nombre: "César Acuña",
        partido: "Alianza para el Progreso",
        porcentaje: 29.1,
        imagenUrl: cesarAcunaImg,
        partidoLogoUrl: appLogo
      },
      {
        nombre: "Keiko Fujimori",
        partido: "Fuerza Popular",
        porcentaje: 23.7,
        imagenUrl: keikoFujimoriImg,
        partidoLogoUrl: fpLogo
      },
      {
        nombre: "Alfredo Barnechea",
        partido: "Acción Popular",
        porcentaje: 17.9,
        imagenUrl: barnecheaImg,
        partidoLogoUrl: apLogo
      },
      {
        nombre: "Alfonso López Chau",
        partido: "Avanza País",
        porcentaje: 13.5,
        imagenUrl: lopezChauImg,
        partidoLogoUrl: avanzaPaisLogo
      },
      {
        nombre: "Fiorella Molinelli",
        partido: "Ahora Nación",
        porcentaje: 9.4,
        imagenUrl: molinelliImg,
        partidoLogoUrl: ahoraNacionLogo
      },
      {
        nombre: "Otros candidatos",
        partido: "Varios partidos",
        porcentaje: 6.4,
        imagenUrl: "https://i.pravatar.cc/150?img=70",
        partidoLogoUrl: "https://img.icons8.com/fluency/48/question-mark.png"
      }
    ]
  }
];
