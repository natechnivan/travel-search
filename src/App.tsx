import { FiltersProvider } from './features/filters/filters-context';
import { Header } from './features/filters/Headers';
import { SearchPage } from './app/routes';

export default function App() {
  return (
    <FiltersProvider>
      <Header />
      <div className="container">
        <SearchPage />
      </div>
    </FiltersProvider>
  );
}