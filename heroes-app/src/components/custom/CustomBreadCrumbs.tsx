import { SlashIcon } from "lucide-react"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../ui/breadcrumb"
import { Link } from "react-router";

interface BreadCrumb {
    label: string;
    to: string;
}

interface Props {
    currentPage: string;
    breadCrumbs?: BreadCrumb[]
}

export const CustomBreadCrumbs = ({ currentPage, breadCrumbs }: Props) => {
    return (
        <Breadcrumb className="my-5">

            <BreadcrumbList>



                {
                    breadCrumbs?.map((crumb) => (
                        <div key={crumb.to} className="flex items-center">
                            <BreadcrumbItem>
                                <BreadcrumbLink asChild>
                                    <Link to={crumb.to}>{crumb.label}</Link>
                                </BreadcrumbLink>
                                <BreadcrumbSeparator>
                                <SlashIcon></SlashIcon>
                            </BreadcrumbSeparator>
                            </BreadcrumbItem>
                        </div>
                    ))
                }

                <BreadcrumbItem>
                    <BreadcrumbLink className="text-black">{currentPage}</BreadcrumbLink>
                </BreadcrumbItem>
            </BreadcrumbList>

        </Breadcrumb>
    )
}
