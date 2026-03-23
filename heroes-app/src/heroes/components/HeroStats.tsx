import { Badge } from "@/components/ui/badge";
import { Users, Heart, Zap} from "lucide-react";
import { HeroStatCard } from "./HeroStatCard";
import { useQuery } from "@tanstack/react-query";
import { getSummary } from "../actions/get-summary";
import { use } from "react";
import { FavoriteHeroContext } from "../context/FavoriteHeroContext";

export const HeroStats = () => {

    const {favoriteCount} = use(FavoriteHeroContext);

    

    const {data:summary} = useQuery({
        queryKey:["summary-information"],
        queryFn:()=> getSummary(),
        staleTime:1000*60*5
    })

    if(!summary){
        return <div>Loading...</div>
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <HeroStatCard
                title="Total de personajes"
                icon={<Users className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-2xl font-bold">{summary?.totalHeroes}</div>
                <div className="flex gap-1 mt-2">
                    <Badge variant="secondary" className="text-xs">
                        {summary?.heroCount}
                    </Badge>
                    <Badge variant="destructive" className="text-xs">
                        {summary?.villainCount}
                    </Badge>
                </div>
            </HeroStatCard>

            <HeroStatCard
                title="Favoritos"
                icon={<Heart className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-2xl font-bold text-red-600">{favoriteCount}</div>
                <p className="text-xs text-muted-foreground">{((favoriteCount / summary?.totalHeroes) * 100).toFixed(2) }%</p>
            </HeroStatCard>

            <HeroStatCard
                title="Fuerte"
                icon={<Zap className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-lg font-bold">{summary?.strongestHero.name}</div>
                <p className="text-xs text-muted-foreground">{summary?.strongestHero.strength}/10</p>
            </HeroStatCard>

            <HeroStatCard
                title="Inteligente"
                icon={<Heart className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-lg font-bold">{summary?.smartestHero.name}</div>
                <p className="text-xs text-muted-foreground">{summary?.smartestHero.intelligence}/10</p>
            </HeroStatCard>
        </div>
    )
}
