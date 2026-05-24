import { SearchView } from "@/components/search-view";
import { getStoreCards } from "@/data/mock";

export default function SearchPage() {
  return <SearchView stores={getStoreCards()} />;
}
