import { CustomJumBotron } from "@/components/custom/CustomJumBotron";
import { HeroStats } from "@/heroes/components/HeroStats";
import { SearchControl } from "./ui/SearchControl";
import { CustomBreadCrumbs } from "@/components/custom/CustomBreadCrumbs";
import {  useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { searchHeroActions } from "@/heroes/actions/search-hero-actions";
import { HeroGrid } from "@/heroes/components/HeroGrid";

const SearchPage = () => {

  const [searchParams] = useSearchParams();

  const name = searchParams.get("name") ?? undefined;
  const strength = searchParams.get("strength") ?? undefined;

  const {data =[]} = useQuery({
    queryKey:["search",{name:name,strength:strength}],
    queryFn: () => searchHeroActions({name,strength}),
    staleTime: 1000 * 60 *5,
  })

  return (
    <>
      <CustomJumBotron title="Universo de super heroes" descripcion="Descubre y explora super heroes"></CustomJumBotron>
      <CustomBreadCrumbs currentPage="Buscador de heroes" 
      //breadCrumbs={[{label:"Home", to:"/"}]} 
      ></CustomBreadCrumbs>
      <HeroStats></HeroStats>
      <SearchControl></SearchControl>
      <HeroGrid heroes={data}></HeroGrid>
    </>
  )
}

export default SearchPage;