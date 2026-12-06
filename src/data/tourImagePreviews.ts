import { guriaAdjaraPreviewMap } from "@/data/guriaAdjaraTourImages";
import { kakhisiPreviewMap } from "@/data/kakhisiTourImages";
import { rachaRaftingPreviewMap } from "@/data/rachaRaftingTourImages";
import { kutaisiRaftingPreviewMap } from "@/data/kutaisiRaftingTourImages";
import { winterActivitiesPreviewMap } from "@/data/winterActivitiesTourImages";
import { shkhmeriCanyoningPreviewMap } from "@/data/shkhmeriCanyoningTourImages";
import { bakhmaroSnowshoeingPreviewMap } from "@/data/bakhmaroSnowshoeingTourImages";
import { authenticRachaGhebiPreviewMap } from "@/data/authenticRachaGhebiImages";
import { tbilisiKakhetiPreviewMap } from "@/data/tbilisiKakhetiImages";
import { culturalToursPreviewMap } from "@/data/culturalToursImages";
import { vashlovaniPreviewMap } from "@/data/vashlovaniTourImages";
import { tobavarchkhiliPreviewMap } from "@/data/tobavarchkhiliImages";
import { winterTourPreviewMap } from "@/data/winterTourImages";
import { svanetiPreviewMap } from "@/data/svanetiTourImages";

const allPreviewMaps: Record<string, string> = {
  ...culturalToursPreviewMap,
  ...tbilisiKakhetiPreviewMap,
  ...authenticRachaGhebiPreviewMap,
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
};

export const getTourPreview = (src: string) => allPreviewMaps[src] ?? src;
