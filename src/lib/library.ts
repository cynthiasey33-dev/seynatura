import type { CategoryId, ExposureId } from "./types";

export type LibraryCategory = Exclude<CategoryId, "autre">;

/**
 * Fiche botanique. Les 200 entrées constituent le catalogue de départ.
 * status "demo" = identité botanique à contrôler avant publication de conseils détaillés.
 * Ne pas présenter de consignes d'entretien non sourcées comme des faits vérifiés.
 */
export interface LibrarySheet {
  id: string;
  commonName: string;
  latinName: string;
  category: LibraryCategory;
  status: "demo" | "verifiee";
  summary: string;
  care?: {
    exposure?: ExposureId;
    watering?: string;
    soil?: string;
    hardiness?: string;
    pruning?: string;
  };
  sources: { title: string; url?: string }[];
  tags: string[];
}

export const LIBRARY_CAPACITY = 200;

const entries = [
  {
    "id": "interieur-001-monstera-deliciosa",
    "commonName": "Monstera",
    "latinName": "Monstera deliciosa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-002-ficus-elastica",
    "commonName": "Caoutchouc",
    "latinName": "Ficus elastica",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-003-spathiphyllum-wallisii",
    "commonName": "Fleur de lune",
    "latinName": "Spathiphyllum wallisii",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-004-epipremnum-aureum",
    "commonName": "Pothos doré",
    "latinName": "Epipremnum aureum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-005-philodendron-hederaceum",
    "commonName": "Philodendron grimpant",
    "latinName": "Philodendron hederaceum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-006-zamioculcas-zamiifolia",
    "commonName": "Zamioculcas",
    "latinName": "Zamioculcas zamiifolia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-007-dracaena-trifasciata",
    "commonName": "Sansevière",
    "latinName": "Dracaena trifasciata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-008-chlorophytum-comosum",
    "commonName": "Chlorophytum",
    "latinName": "Chlorophytum comosum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-009-pilea-peperomioides",
    "commonName": "Pilea peperomioides",
    "latinName": "Pilea peperomioides",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-010-goeppertia-orbifolia",
    "commonName": "Calathea orbifolia",
    "latinName": "Goeppertia orbifolia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-011-maranta-leuconeura",
    "commonName": "Maranta leuconeura",
    "latinName": "Maranta leuconeura",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-012-alocasia-zebrina",
    "commonName": "Alocasia zebrina",
    "latinName": "Alocasia zebrina",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-013-alocasia-macrorrhizos",
    "commonName": "Alocasia macrorrhizos",
    "latinName": "Alocasia macrorrhizos",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-014-anthurium-andraeanum",
    "commonName": "Anthurium",
    "latinName": "Anthurium andraeanum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-015-phalaenopsis",
    "commonName": "Orchidée papillon",
    "latinName": "Phalaenopsis",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-016-schlumbergera",
    "commonName": "Cactus de Noël",
    "latinName": "Schlumbergera",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-017-hatiora-gaertneri",
    "commonName": "Cactus de Pâques",
    "latinName": "Hatiora gaertneri",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-018-crassula-ovata",
    "commonName": "Crassula ovata",
    "latinName": "Crassula ovata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-019-aloe-vera",
    "commonName": "Aloe vera",
    "latinName": "Aloe vera",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-020-haworthiopsis-attenuata",
    "commonName": "Haworthia zébrée",
    "latinName": "Haworthiopsis attenuata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-021-echeveria-elegans",
    "commonName": "Echeveria elegans",
    "latinName": "Echeveria elegans",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-022-ficus-lyrata",
    "commonName": "Ficus lyrata",
    "latinName": "Ficus lyrata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-023-ficus-benjamina",
    "commonName": "Ficus benjamina",
    "latinName": "Ficus benjamina",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-024-dracaena-reflexa-var-angustifolia",
    "commonName": "Dracaena marginata",
    "latinName": "Dracaena reflexa var. angustifolia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-025-dracaena-fragrans",
    "commonName": "Dragonnier parfumé",
    "latinName": "Dracaena fragrans",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-026-howea-forsteriana",
    "commonName": "Kentia",
    "latinName": "Howea forsteriana",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-027-dypsis-lutescens",
    "commonName": "Areca",
    "latinName": "Dypsis lutescens",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-028-chamaedorea-elegans",
    "commonName": "Palmier chamaedorea",
    "latinName": "Chamaedorea elegans",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-029-monstera-adansonii",
    "commonName": "Monstera adansonii",
    "latinName": "Monstera adansonii",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-030-philodendron-birkin",
    "commonName": "Philodendron 'Birkin'",
    "latinName": "Philodendron 'Birkin'",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-031-scindapsus-pictus",
    "commonName": "Scindapsus pictus",
    "latinName": "Scindapsus pictus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-032-syngonium-podophyllum",
    "commonName": "Syngonium",
    "latinName": "Syngonium podophyllum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-033-dieffenbachia-seguine",
    "commonName": "Dieffenbachia",
    "latinName": "Dieffenbachia seguine",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-034-aglaonema-commutatum",
    "commonName": "Aglaonema",
    "latinName": "Aglaonema commutatum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-035-aspidistra-elatior",
    "commonName": "Aspidistra",
    "latinName": "Aspidistra elatior",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-036-nephrolepis-exaltata",
    "commonName": "Fougère de Boston",
    "latinName": "Nephrolepis exaltata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-037-asplenium-nidus",
    "commonName": "Fougère nid-d'oiseau",
    "latinName": "Asplenium nidus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-038-davallia-canariensis",
    "commonName": "Fougère patte de lapin",
    "latinName": "Davallia canariensis",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-039-ceropegia-woodii",
    "commonName": "Ceropegia woodii",
    "latinName": "Ceropegia woodii",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-040-hoya-carnosa",
    "commonName": "Hoya carnosa",
    "latinName": "Hoya carnosa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-041-hoya-lanceolata-subsp-bella",
    "commonName": "Hoya bella",
    "latinName": "Hoya lanceolata subsp. bella",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-042-peperomia-obtusifolia",
    "commonName": "Peperomia obtusifolia",
    "latinName": "Peperomia obtusifolia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-043-peperomia-argyreia",
    "commonName": "Peperomia argyreia",
    "latinName": "Peperomia argyreia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-044-fittonia-albivenis",
    "commonName": "Fittonia",
    "latinName": "Fittonia albivenis",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-045-tradescantia-zebrina",
    "commonName": "Tradescantia zebrina",
    "latinName": "Tradescantia zebrina",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-046-tradescantia-pallida",
    "commonName": "Misère pourpre",
    "latinName": "Tradescantia pallida",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-047-begonia-maculata",
    "commonName": "Bégonia maculata",
    "latinName": "Begonia maculata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-048-begonia-rex-cultorum",
    "commonName": "Bégonia rex",
    "latinName": "Begonia rex-cultorum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-049-streptocarpus-ionanthus",
    "commonName": "Streptocarpus",
    "latinName": "Streptocarpus ionanthus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-050-streptocarpus-ionanthus",
    "commonName": "Violette africaine",
    "latinName": "Streptocarpus ionanthus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-051-gardenia-jasminoides",
    "commonName": "Gardenia",
    "latinName": "Gardenia jasminoides",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-052-stephanotis-floribunda",
    "commonName": "Jasmin de Madagascar",
    "latinName": "Stephanotis floribunda",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-053-mandevilla-sanderi",
    "commonName": "Dipladénia",
    "latinName": "Mandevilla sanderi",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-054-hibiscus-rosa-sinensis",
    "commonName": "Hibiscus d'intérieur",
    "latinName": "Hibiscus rosa-sinensis",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-055-clivia-miniata",
    "commonName": "Clivia",
    "latinName": "Clivia miniata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-056-hippeastrum",
    "commonName": "Amaryllis",
    "latinName": "Hippeastrum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-057-cyclamen-persicum",
    "commonName": "Cyclamen persicum",
    "latinName": "Cyclamen persicum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-058-primula-obconica",
    "commonName": "Primevère des fleuristes",
    "latinName": "Primula obconica",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-059-euphorbia-pulcherrima",
    "commonName": "Poinsettia",
    "latinName": "Euphorbia pulcherrima",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-060-codiaeum-variegatum",
    "commonName": "Croton",
    "latinName": "Codiaeum variegatum",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-061-heptapleurum-arboricola",
    "commonName": "Schefflera",
    "latinName": "Heptapleurum arboricola",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-062-pachira-aquatica",
    "commonName": "Pachira",
    "latinName": "Pachira aquatica",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-063-polyscias-fruticosa",
    "commonName": "Polyscias",
    "latinName": "Polyscias fruticosa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-064-yucca-gigantea",
    "commonName": "Yucca d'intérieur",
    "latinName": "Yucca gigantea",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-065-beaucarnea-recurvata",
    "commonName": "Beaucarnea",
    "latinName": "Beaucarnea recurvata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-066-ficus-microcarpa",
    "commonName": "Ficus microcarpa",
    "latinName": "Ficus microcarpa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-067-ficus-pumila",
    "commonName": "Ficus pumila",
    "latinName": "Ficus pumila",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-068-ulmus-parvifolia",
    "commonName": "Bonsaï orme de Chine",
    "latinName": "Ulmus parvifolia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-069-ficus-microcarpa",
    "commonName": "Bonsaï ficus",
    "latinName": "Ficus microcarpa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-070-tillandsia-ionantha",
    "commonName": "Tillandsia",
    "latinName": "Tillandsia ionantha",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-071-guzmania-lingulata",
    "commonName": "Bromélia",
    "latinName": "Guzmania lingulata",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-072-ananas-comosus",
    "commonName": "Ananas ornemental",
    "latinName": "Ananas comosus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-073-cyperus-alternifolius",
    "commonName": "Papyrus d'intérieur",
    "latinName": "Cyperus alternifolius",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-074-cyperus-zumula",
    "commonName": "Cyperus zumula",
    "latinName": "Cyperus zumula",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-075-hedera-helix",
    "commonName": "Lierre",
    "latinName": "Hedera helix",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-076-senecio-macroglossus",
    "commonName": "Lierre du Cap",
    "latinName": "Senecio macroglossus",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-077-muehlenbeckia-complexa",
    "commonName": "Muehlenbeckia",
    "latinName": "Muehlenbeckia complexa",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-078-rhipsalis-baccifera",
    "commonName": "Rhipsalis",
    "latinName": "Rhipsalis baccifera",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-079-dischidia-nummularia",
    "commonName": "Dischidia",
    "latinName": "Dischidia nummularia",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "interieur-080-aeschynanthus-radicans",
    "commonName": "Aeschynanthus",
    "latinName": "Aeschynanthus radicans",
    "category": "interieur",
    "tags": [
      "feuillage"
    ]
  },
  {
    "id": "agrumes-001-citrus-limon",
    "commonName": "Citronnier commun",
    "latinName": "Citrus × limon",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-002-citrus-meyeri",
    "commonName": "Citronnier 'Meyer'",
    "latinName": "Citrus × meyeri",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-003-citrus-limon-eureka",
    "commonName": "Citronnier 'Eureka'",
    "latinName": "Citrus × limon 'Eureka'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-004-citrus-limon-lisbon",
    "commonName": "Citronnier 'Lisbon'",
    "latinName": "Citrus × limon 'Lisbon'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-005-citrus-limon",
    "commonName": "Citronnier '4 saisons'",
    "latinName": "Citrus × limon",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-006-citrus-australasica",
    "commonName": "Citron caviar",
    "latinName": "Citrus australasica",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-007-citrus-hystrix",
    "commonName": "Combava",
    "latinName": "Citrus hystrix",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-008-citrus-junos",
    "commonName": "Yuzu",
    "latinName": "Citrus junos",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-009-citrus-medica-var-sarcodactylis",
    "commonName": "Main de Bouddha",
    "latinName": "Citrus medica var. sarcodactylis",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-010-citrus-medica",
    "commonName": "Cédratier",
    "latinName": "Citrus medica",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-011-citrus-latifolia",
    "commonName": "Lime de Tahiti",
    "latinName": "Citrus × latifolia",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-012-citrus-aurantiifolia",
    "commonName": "Limettier mexicain",
    "latinName": "Citrus × aurantiifolia",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-013-citrus-sinensis",
    "commonName": "Oranger doux",
    "latinName": "Citrus × sinensis",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-014-citrus-sinensis",
    "commonName": "Oranger sanguin",
    "latinName": "Citrus × sinensis",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-015-citrus-sinensis-washington-navel",
    "commonName": "Oranger 'Washington Navel'",
    "latinName": "Citrus × sinensis 'Washington Navel'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-016-citrus-sinensis-valencia",
    "commonName": "Oranger 'Valencia'",
    "latinName": "Citrus × sinensis 'Valencia'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-017-citrus-clementina",
    "commonName": "Clémentinier",
    "latinName": "Citrus × clementina",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-018-citrus-reticulata",
    "commonName": "Mandarinier",
    "latinName": "Citrus reticulata",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-019-citrus-unshiu",
    "commonName": "Mandarinier 'Satsuma'",
    "latinName": "Citrus unshiu",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-020-citrus-reticulata-ponkan",
    "commonName": "Mandarinier 'Ponkan'",
    "latinName": "Citrus reticulata 'Ponkan'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-021-citrus-reticulata-citrus-sinensis",
    "commonName": "Tangor 'Ortanique'",
    "latinName": "Citrus reticulata × Citrus × sinensis",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-022-citrus-tangelo-minneola",
    "commonName": "Tangelo 'Minneola'",
    "latinName": "Citrus × tangelo 'Minneola'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-023-citrus-paradisi",
    "commonName": "Pomelo",
    "latinName": "Citrus × paradisi",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-024-citrus-maxima",
    "commonName": "Pamplemoussier",
    "latinName": "Citrus maxima",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-025-citrus-japonica",
    "commonName": "Kumquat rond",
    "latinName": "Citrus japonica",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-026-citrus-japonica",
    "commonName": "Kumquat ovale",
    "latinName": "Citrus japonica",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-027-citrus-microcarpa",
    "commonName": "Calamondin",
    "latinName": "Citrus × microcarpa",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-028-citrus-floridana",
    "commonName": "Limequat",
    "latinName": "Citrus × floridana",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-029-poncirus-trifoliata",
    "commonName": "Citronnier épineux",
    "latinName": "Poncirus trifoliata",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-030-citrus-insitorum-carrizo",
    "commonName": "Citrange 'Carrizo'",
    "latinName": "Citrus × insitorum 'Carrizo'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-031-citrus-georgiana",
    "commonName": "Citrangequat",
    "latinName": "Citrus × georgiana",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-032-poncirus-trifoliata",
    "commonName": "Oranger trifolié",
    "latinName": "Poncirus trifoliata",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-033-citrus-bergamia",
    "commonName": "Bergamotier",
    "latinName": "Citrus bergamia",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-034-citrus-aurantium",
    "commonName": "Bigaradier",
    "latinName": "Citrus × aurantium",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-035-citrus-sinensis-tarocco",
    "commonName": "Oranger 'Tarocco'",
    "latinName": "Citrus × sinensis 'Tarocco'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-036-citrus-clementina",
    "commonName": "Clémentinier 'Fine'",
    "latinName": "Citrus × clementina",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-037-citrus-nobilis-kara",
    "commonName": "Mandarinier 'Kara'",
    "latinName": "Citrus × nobilis 'Kara'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-038-citrus-limon-femminello",
    "commonName": "Citronnier 'Femminello'",
    "latinName": "Citrus × limon 'Femminello'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-039-citrus-limon-verna",
    "commonName": "Citronnier 'Verna'",
    "latinName": "Citrus × limon 'Verna'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "agrumes-040-citrus-limon-interdonato",
    "commonName": "Citronnier 'Interdonato'",
    "latinName": "Citrus × limon 'Interdonato'",
    "category": "agrumes",
    "tags": [
      "fruitier"
    ]
  },
  {
    "id": "aromatiques-001-ocimum-basilicum",
    "commonName": "Basilic grand vert",
    "latinName": "Ocimum basilicum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-002-ocimum-basilicum-purpurascens",
    "commonName": "Basilic pourpre",
    "latinName": "Ocimum basilicum 'Purpurascens'",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-003-ocimum-africanum",
    "commonName": "Basilic citron",
    "latinName": "Ocimum × africanum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-004-thymus-vulgaris",
    "commonName": "Thym commun",
    "latinName": "Thymus vulgaris",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-005-thymus-citriodorus",
    "commonName": "Thym citron",
    "latinName": "Thymus × citriodorus",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-006-thymus-serpyllum",
    "commonName": "Thym serpolet",
    "latinName": "Thymus serpyllum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-007-salvia-rosmarinus",
    "commonName": "Romarin",
    "latinName": "Salvia rosmarinus",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-008-salvia-officinalis",
    "commonName": "Sauge officinale",
    "latinName": "Salvia officinalis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-009-salvia-elegans",
    "commonName": "Sauge ananas",
    "latinName": "Salvia elegans",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-010-mentha-spicata",
    "commonName": "Menthe verte",
    "latinName": "Mentha spicata",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-011-mentha-piperita",
    "commonName": "Menthe poivrée",
    "latinName": "Mentha × piperita",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-012-mentha-piperita-chocolate",
    "commonName": "Menthe chocolat",
    "latinName": "Mentha × piperita 'Chocolate'",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-013-mentha-spicata-var-crispa",
    "commonName": "Menthe marocaine",
    "latinName": "Mentha spicata var. crispa",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-014-petroselinum-crispum",
    "commonName": "Persil plat",
    "latinName": "Petroselinum crispum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-015-petroselinum-crispum-var-crispum",
    "commonName": "Persil frisé",
    "latinName": "Petroselinum crispum var. crispum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-016-allium-schoenoprasum",
    "commonName": "Ciboulette",
    "latinName": "Allium schoenoprasum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-017-allium-tuberosum",
    "commonName": "Ciboule de Chine",
    "latinName": "Allium tuberosum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-018-coriandrum-sativum",
    "commonName": "Coriandre",
    "latinName": "Coriandrum sativum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-019-anethum-graveolens",
    "commonName": "Aneth",
    "latinName": "Anethum graveolens",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-020-foeniculum-vulgare",
    "commonName": "Fenouil doux",
    "latinName": "Foeniculum vulgare",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-021-artemisia-dracunculus",
    "commonName": "Estragon français",
    "latinName": "Artemisia dracunculus",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-022-allium-fistulosum",
    "commonName": "Ciboule",
    "latinName": "Allium fistulosum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-023-origanum-vulgare",
    "commonName": "Origan",
    "latinName": "Origanum vulgare",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-024-origanum-majorana",
    "commonName": "Marjolaine",
    "latinName": "Origanum majorana",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-025-satureja-hortensis",
    "commonName": "Sarriette des jardins",
    "latinName": "Satureja hortensis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-026-satureja-montana",
    "commonName": "Sarriette vivace",
    "latinName": "Satureja montana",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-027-melissa-officinalis",
    "commonName": "Mélisse",
    "latinName": "Melissa officinalis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-028-aloysia-citrodora",
    "commonName": "Verveine citronnelle",
    "latinName": "Aloysia citrodora",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-029-lavandula-angustifolia",
    "commonName": "Lavande vraie",
    "latinName": "Lavandula angustifolia",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-030-lavandula-intermedia",
    "commonName": "Lavandin",
    "latinName": "Lavandula × intermedia",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-031-hyssopus-officinalis",
    "commonName": "Hysope",
    "latinName": "Hyssopus officinalis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-032-laurus-nobilis",
    "commonName": "Laurier-sauce",
    "latinName": "Laurus nobilis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-033-borago-officinalis",
    "commonName": "Bourrache",
    "latinName": "Borago officinalis",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-034-chamaemelum-nobile",
    "commonName": "Camomille romaine",
    "latinName": "Chamaemelum nobile",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-035-matricaria-chamomilla",
    "commonName": "Camomille allemande",
    "latinName": "Matricaria chamomilla",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-036-sanguisorba-minor",
    "commonName": "Pimprenelle",
    "latinName": "Sanguisorba minor",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-037-agastache-foeniculum",
    "commonName": "Agastache anisée",
    "latinName": "Agastache foeniculum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-038-perilla-frutescens",
    "commonName": "Périlla",
    "latinName": "Perilla frutescens",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-039-armoracia-rusticana",
    "commonName": "Raifort",
    "latinName": "Armoracia rusticana",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "aromatiques-040-allium-ursinum",
    "commonName": "Ail des ours",
    "latinName": "Allium ursinum",
    "category": "aromatiques",
    "tags": [
      "culinaire"
    ]
  },
  {
    "id": "rosiers-001-rosa-pierre-de-ronsard",
    "commonName": "Rosier 'Pierre de Ronsard'",
    "latinName": "Rosa 'Pierre de Ronsard'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-002-rosa-graham-thomas",
    "commonName": "Rosier 'Graham Thomas'",
    "latinName": "Rosa 'Graham Thomas'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-003-rosa-iceberg",
    "commonName": "Rosier 'Iceberg'",
    "latinName": "Rosa 'Iceberg'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-004-rosa-queen-elizabeth",
    "commonName": "Rosier 'Queen Elizabeth'",
    "latinName": "Rosa 'Queen Elizabeth'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-005-rosa-the-fairy",
    "commonName": "Rosier 'The Fairy'",
    "latinName": "Rosa 'The Fairy'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-006-rosa-bonica",
    "commonName": "Rosier 'Bonica'",
    "latinName": "Rosa 'Bonica'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-007-rosa-sally-holmes",
    "commonName": "Rosier 'Sally Holmes'",
    "latinName": "Rosa 'Sally Holmes'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-008-rosa-new-dawn",
    "commonName": "Rosier 'New Dawn'",
    "latinName": "Rosa 'New Dawn'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-009-rosa-mme-alfred-carrière",
    "commonName": "Rosier 'Mme Alfred Carrière'",
    "latinName": "Rosa 'Mme Alfred Carrière'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-010-rosa-pierre-arditi",
    "commonName": "Rosier 'Pierre Arditi'",
    "latinName": "Rosa 'Pierre Arditi'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-011-rosa-papa-meilland",
    "commonName": "Rosier 'Papa Meilland'",
    "latinName": "Rosa 'Papa Meilland'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-012-rosa-eden-rose",
    "commonName": "Rosier 'Eden Rose'",
    "latinName": "Rosa 'Eden Rose'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-013-rosa-westerland",
    "commonName": "Rosier 'Westerland'",
    "latinName": "Rosa 'Westerland'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-014-rosa-leonardo-da-vinci",
    "commonName": "Rosier 'Leonardo da Vinci'",
    "latinName": "Rosa 'Leonardo da Vinci'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-015-rosa-ballerina",
    "commonName": "Rosier 'Ballerina'",
    "latinName": "Rosa 'Ballerina'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-016-rosa-félicité-et-perpétue",
    "commonName": "Rosier 'Félicité et Perpétue'",
    "latinName": "Rosa 'Félicité et Perpétue'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-017-rosa-albertine",
    "commonName": "Rosier 'Albertine'",
    "latinName": "Rosa 'Albertine'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-018-rosa-veilchenblau",
    "commonName": "Rosier 'Veilchenblau'",
    "latinName": "Rosa 'Veilchenblau'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-019-rosa-ghislaine-de-féligonde",
    "commonName": "Rosier 'Ghislaine de Féligonde'",
    "latinName": "Rosa 'Ghislaine de Féligonde'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-020-rosa-albéric-barbier",
    "commonName": "Rosier 'Alberic Barbier'",
    "latinName": "Rosa 'Albéric Barbier'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-021-rosa-sombreuil",
    "commonName": "Rosier 'Sombreuil'",
    "latinName": "Rosa 'Sombreuil'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-022-rosa-zéphirine-drouhin",
    "commonName": "Rosier 'Zéphirine Drouhin'",
    "latinName": "Rosa 'Zéphirine Drouhin'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-023-rosa-madame-isaac-pereire",
    "commonName": "Rosier 'Madame Isaac Pereire'",
    "latinName": "Rosa 'Madame Isaac Pereire'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-024-rosa-charles-de-mills",
    "commonName": "Rosier 'Charles de Mills'",
    "latinName": "Rosa 'Charles de Mills'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-025-rosa-cardinal-de-richelieu",
    "commonName": "Rosier 'Cardinal de Richelieu'",
    "latinName": "Rosa 'Cardinal de Richelieu'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-026-rosa-jacques-cartier",
    "commonName": "Rosier 'Jacques Cartier'",
    "latinName": "Rosa 'Jacques Cartier'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-027-rosa-comte-de-chambord",
    "commonName": "Rosier 'Comte de Chambord'",
    "latinName": "Rosa 'Comte de Chambord'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-028-rosa-reine-des-violettes",
    "commonName": "Rosier 'Reine des Violettes'",
    "latinName": "Rosa 'Reine des Violettes'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-029-rosa-rose-de-rescht",
    "commonName": "Rosier 'Rose de Rescht'",
    "latinName": "Rosa 'Rose de Rescht'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-030-rosa-ferdinand-pichard",
    "commonName": "Rosier 'Ferdinand Pichard'",
    "latinName": "Rosa 'Ferdinand Pichard'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-031-rosa-paul-s-himalayan-musk",
    "commonName": "Rosier 'Paul's Himalayan Musk'",
    "latinName": "Rosa 'Paul's Himalayan Musk'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-032-rosa-wedding-day",
    "commonName": "Rosier 'Wedding Day'",
    "latinName": "Rosa 'Wedding Day'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-033-rosa-gloire-de-dijon",
    "commonName": "Rosier 'Gloire de Dijon'",
    "latinName": "Rosa 'Gloire de Dijon'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-034-rosa-mme-hardy",
    "commonName": "Rosier 'Mme Hardy'",
    "latinName": "Rosa 'Mme Hardy'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-035-rosa-stanwell-perpetual",
    "commonName": "Rosier 'Stanwell Perpetual'",
    "latinName": "Rosa 'Stanwell Perpetual'",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-036-rosa-rugosa",
    "commonName": "Rosier rugueux",
    "latinName": "Rosa rugosa",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-037-rosa-spinosissima",
    "commonName": "Rosier pimprenelle",
    "latinName": "Rosa spinosissima",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-038-rosa-gallica",
    "commonName": "Rosier de France",
    "latinName": "Rosa gallica",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-039-rosa-moschata",
    "commonName": "Rosier musqué",
    "latinName": "Rosa moschata",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  },
  {
    "id": "rosiers-040-rosa-canina",
    "commonName": "Rosier des chiens",
    "latinName": "Rosa canina",
    "category": "rosiers",
    "tags": [
      "floraison"
    ]
  }
];

export const LIBRARY: LibrarySheet[] = entries.map((entry) => ({
  ...entry,
  status: "demo",
  summary: "Fiche de catalogue : les conseils détaillés seront ajoutés après vérification botanique et horticole sur des sources fiables.",
  sources: [],
}));

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function searchLibrary(q: string, category: LibraryCategory | "toutes") {
  const nq = norm(q.trim());
  return LIBRARY.filter(
    (s) =>
      (category === "toutes" || s.category === category) &&
      (!nq || [s.commonName, s.latinName, ...s.tags].some((v) => norm(v).includes(nq))),
  );
}