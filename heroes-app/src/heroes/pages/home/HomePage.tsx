import {
  Heart,
} from "lucide-react"

import { TabsList,Tabs,TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { CustomJumBotron } from "@/components/custom/CustomJumBotron"
import { HeroStats } from "@/heroes/components/HeroStats"
import { HeroGrid } from "@/heroes/components/HeroGrid"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { CustomBreadCrumbs } from "@/components/custom/CustomBreadCrumbs"
import { useQuery } from "@tanstack/react-query"
import { getHeroesByPage } from "@/heroes/actions/get-heroes"
import { useSearchParams } from "react-router"
import { use, useMemo } from "react"
import { getSummary } from "@/heroes/actions/get-summary"
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext"

export const HomePage = () => {

  const [searchParams,setSearchParams] = useSearchParams();

  const {favoriteCount,favorites} = use(FavoriteHeroContext);

  const activeTab = searchParams.get("tab") ?? "all";
  const page = searchParams.get("page") ?? "1";
  const limit = searchParams.get("limit") ?? "6";
  const category = searchParams.get("category") ?? "all";

  const selectedTab = useMemo(()=>{
    const validTabs =["all","favorites","heroes","villains"];
    return validTabs.includes(activeTab)? activeTab:"all";
  },[activeTab]);

  const {data:heroesResponse} = useQuery({queryKey:["heroes",{page:page,limit:limit, category:category}], queryFn: ()=> getHeroesByPage(+page,+limit,category),
    staleTime: 1000*60*5
  });

  const {data:summary} = useQuery({
          queryKey:["summary-information"],
          queryFn:()=> getSummary(),
          staleTime:1000*60*5
      })


  return (
    <>
        {/* Header */}
        <CustomJumBotron title="Universo de super heroes" descripcion="Descubre y explora super heroes"></CustomJumBotron>
        <CustomBreadCrumbs currentPage="Home"></CustomBreadCrumbs>
        {/* Stats Dashboard */}
        <HeroStats></HeroStats>

        {/* Tabs */}
        <Tabs value={selectedTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">

            <TabsTrigger value="all" onClick={()=>setSearchParams((prev)=>{
              prev.set("tab","all");
              prev.set("category","all");
              prev.set("page","1");
              return prev;
            })}>All Characters ({summary?.totalHeroes})
            </TabsTrigger>

            <TabsTrigger value="favorites" className="flex items-center gap-2" onClick={()=>setSearchParams((prev)=>{
              prev.set("tab","favorites");
              return prev;
            })}>
              <Heart className="h-4 w-4" />
              Favorites ({favoriteCount})
            </TabsTrigger>

            <TabsTrigger value="heroes" onClick={()=> setSearchParams((prev)=>{
              prev.set("tab","heroes");
              prev.set("category","hero");
              prev.set("page","1");
              return prev;
            })}>Heroes ({summary?.heroCount})
            </TabsTrigger>

            <TabsTrigger 
              value="villains" 
              onClick={() =>
                setSearchParams((prev) => {
                  prev.set('tab', 'villains');
                  prev.set('category', 'villain');
                  prev.set('page', '1');
                  return prev;
                })
              }
            >Villains ({summary?.villainCount})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="all">
            <HeroGrid heroes={heroesResponse?.heroes ?? []}></HeroGrid>
          </TabsContent>

          <TabsContent value="favorites">
            <HeroGrid heroes={favorites}></HeroGrid>
          </TabsContent>

          <TabsContent value="heroes">
            <HeroGrid heroes={heroesResponse?.heroes ?? []}></HeroGrid>
          </TabsContent>

          <TabsContent value="villains">
            <HeroGrid heroes={heroesResponse?.heroes ?? []}></HeroGrid>
          </TabsContent>
        </Tabs>


        {/* Pagination */}
        {selectedTab !== "favorites" && (
          <CustomPagination totalPages={heroesResponse?.pages ?? 1}></CustomPagination>
        )}
    </>
  )
}
