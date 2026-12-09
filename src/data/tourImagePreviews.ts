import { guriaAdjaraPreviewMap } from "@/data/guriaAdjaraTourImages";
import { kakhisiPreviewMap } from "@/data/kakhisiTourImages";
import { rachaRaftingPreviewMap } from "@/data/rachaRaftingTourImages";
import { kutaisiRaftingPreviewMap } from "@/data/kutaisiRaftingTourImages";
import { winterActivitiesPreviewMap } from "@/data/winterActivitiesTourImages";
import { shkhmeriCanyoningPreviewMap } from "@/data/shkhmeriCanyoningTourImages";
import { bakhmaroSnowshoeingPreviewMap } from "@/data/bakhmaroSnowshoeingTourImages";
import { authenticRachaGhebiPreviewMap } from "@/data/authenticRachaGhebiImages";
import { akhalchalaTsekuriPreviewMap } from "@/data/akhalchalaTsekuriImages";
import { tbilisiKakhetiPreviewMap } from "@/data/tbilisiKakhetiImages";
import { culturalToursPreviewMap } from "@/data/culturalToursImages";
import { vashlovaniPreviewMap } from "@/data/vashlovaniTourImages";
import { tobavarchkhiliPreviewMap } from "@/data/tobavarchkhiliImages";
import { winterTourPreviewMap } from "@/data/winterTourImages";
import { svanetiPreviewMap } from "@/data/svanetiTourImages";
import { mtiralaPreviewMap } from "@/data/mtiralaTourImages";
import { okrotskaliPreviewMap } from "@/data/okrotskaliTourImages";
import { blackRockLakePreviewMap } from "@/data/blackRockLakeTourImages";
import { mountKazbekPreviewMap } from "@/data/mountKazbekTourImages";
import { georgiaFourByFourPreviewMap } from "@/data/georgiaFourByFourTourImages";
import { svanetiSkiPreviewMap } from "@/data/svanetiSkiTourImages";
import { speleologyPreviewMap } from "@/data/speleologyTourImages";
import { alpineExpeditionsPreviewMap } from "@/data/alpineExpeditionsImages";

const allPreviewMaps: Record<string, string> = {
  ...culturalToursPreviewMap,
  ...tbilisiKakhetiPreviewMap,
  ...authenticRachaGhebiPreviewMap,
  ...akhalchalaTsekuriPreviewMap,
  ...bakhmaroSnowshoeingPreviewMap,
  ...shkhmeriCanyoningPreviewMap,
  ...kakhisiPreviewMap,
  ...winterActivitiesPreviewMap,
  ...kutaisiRaftingPreviewMap,
  ...rachaRaftingPreviewMap,
  ...guriaAdjaraPreviewMap,
  ...vashlovaniPreviewMap,
  ...tobavarchkhiliPreviewMap,
  ...winterTourPreviewMap,
  ...svanetiPreviewMap,
  ...mtiralaPreviewMap,
  ...okrotskaliPreviewMap,
  ...blackRockLakePreviewMap,
  ...mountKazbekPreviewMap,
  ...georgiaFourByFourPreviewMap,
  ...svanetiSkiPreviewMap,
  ...speleologyPreviewMap,
  ...alpineExpeditionsPreviewMap,
};

export const getTourPreview = (src: string) => allPreviewMaps[src] ?? src;
