import NavVerticalFiltersItem from "./NavVerticalFiltersItem";

function NavVerticalFilters({ data }) {
  return (
    <>
      {data.map((categorie, index) => (
        <NavVerticalFiltersItem
          key={index}
          hasChild={categorie.sub_categories.length > 0}
          item={categorie}
        />
      ))}
    </>
  );
}

export default NavVerticalFilters;
