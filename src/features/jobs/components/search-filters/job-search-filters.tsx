import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Check, Filter, MapPin, Search, X } from "lucide-react";
import { useState } from "react";

export interface JobFilters {
  search: string;
  location: string;
  employmentTypes: string[];
  salaryRange: string;
}

interface JobSearchFiltersProps {
  filters: JobFilters;
  onFiltersChange: (filters: JobFilters) => void;
  locations: string[];
  totalResults: number;
}

export const JobSearchFilters = ({
  filters,
  onFiltersChange,
  locations,
  totalResults,
}: JobSearchFiltersProps) => {
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [isEmploymentOpen, setIsEmploymentOpen] = useState(false);
  const [isSalaryOpen, setIsSalaryOpen] = useState(false);

  const employmentTypes = [
    { value: "full-time", label: "Full-time" },
    { value: "part-time", label: "Part-time" },
    { value: "contract", label: "Contract" },
  ];

  const salaryRanges = [
    { value: "all", label: "All Salaries" },
    { value: "0-50k", label: "$0 - $50k" },
    { value: "50k-80k", label: "$50k - $80k" },
    { value: "80k-120k", label: "$80k - $120k" },
    { value: "120k+", label: "$120k+" },
  ];

  const toggleEmploymentType = (type: string) => {
    const updated = filters.employmentTypes.includes(type)
      ? filters.employmentTypes.filter((t) => t !== type)
      : [...filters.employmentTypes, type];
    onFiltersChange({ ...filters, employmentTypes: updated });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      search: "",
      location: "",
      employmentTypes: [],
      salaryRange: "all",
    });
  };

  const hasActiveFilters =
    filters.location ||
    filters.employmentTypes.length > 0 ||
    filters.salaryRange !== "all";

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search jobs, titles, companies..."
            value={filters.search}
            onChange={(e) =>
              onFiltersChange({ ...filters, search: e.target.value })
            }
            className="pl-10 pr-10"
          />
          {filters.search && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
              onClick={() => onFiltersChange({ ...filters, search: "" })}
            >
              <X className="size-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Location Filter */}
        <Popover open={isLocationOpen} onOpenChange={setIsLocationOpen}>
          <PopoverTrigger asChild>
            <Button
              variant={filters.location ? "default" : "outline"}
              className="gap-2"
            >
              <MapPin className="size-4" />
              {filters.location || "Location"}
              {filters.location && (
                <X
                  className="size-3"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFiltersChange({ ...filters, location: "" });
                  }}
                />
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="p-0 w-[250px]" align="start">
            <Command>
              <CommandInput placeholder="Search location..." />
              <CommandList>
                <CommandEmpty>No location found.</CommandEmpty>
                <CommandGroup>
                  {locations.map((location) => (
                    <CommandItem
                      key={location}
                      value={location}
                      onSelect={() => {
                        onFiltersChange({
                          ...filters,
                          location:
                            filters.location === location ? "" : location,
                        });
                        setIsLocationOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          filters.location === location
                            ? "opacity-100"
                            : "opacity-0"
                        )}
                      />
                      {location}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>

        {/* Employment Type Filter */}
        <Popover open={isEmploymentOpen} onOpenChange={setIsEmploymentOpen}>
          <PopoverTrigger asChild>
            <Button
              variant={
                filters.employmentTypes.length > 0 ? "default" : "outline"
              }
              className="gap-2"
            >
              <Filter className="size-4" />
              Job Type
              {filters.employmentTypes.length > 0 && (
                <span className="ml-1 rounded-full bg-background/20 px-2 py-0.5 text-xs">
                  {filters.employmentTypes.length}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[250px]" align="start">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-3">Employment Type</h4>
                <div className="space-y-3">
                  {employmentTypes.map((type) => (
                    <div key={type.value} className="flex items-center gap-2">
                      <Checkbox
                        id={type.value}
                        checked={filters.employmentTypes.includes(type.value)}
                        onCheckedChange={() => toggleEmploymentType(type.value)}
                      />
                      <label
                        htmlFor={type.value}
                        className="text-sm cursor-pointer select-none"
                      >
                        {type.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Salary Range Filter */}
        <Popover open={isSalaryOpen} onOpenChange={setIsSalaryOpen}>
          <PopoverTrigger asChild>
            <Button
              variant={filters.salaryRange !== "all" ? "default" : "outline"}
              className="gap-2"
            >
              Salary
              {filters.salaryRange !== "all" && (
                <X
                  className="size-3"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFiltersChange({ ...filters, salaryRange: "all" });
                  }}
                />
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[200px]" align="start">
            <div className="space-y-2">
              {salaryRanges.map((range) => (
                <Button
                  key={range.value}
                  variant={
                    filters.salaryRange === range.value ? "default" : "ghost"
                  }
                  className="w-full justify-start"
                  onClick={() => {
                    onFiltersChange({ ...filters, salaryRange: range.value });
                    setIsSalaryOpen(false);
                  }}
                >
                  {range.label}
                </Button>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* Clear All Filters */}
        {hasActiveFilters && (
          <>
            <Separator orientation="vertical" className="h-6" />
            <Button variant="ghost" size="sm" onClick={clearAllFilters}>
              Clear all
            </Button>
          </>
        )}
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        {totalResults} {totalResults === 1 ? "job" : "jobs"} found
      </div>
    </div>
  );
};
