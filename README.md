# Revogrid - multiFilterItems condition propagation 

## Quick start
requirements: access to @revolist:registry=https://npm.rv-grid.com

```sh
pnpm install
pnpm run start
```

## issues
multiple condition from advanceFilter are not considered by Infinity-scroll


### hypotesis
the InfinityScroll captures only detail.collection, which (per the community runFiltering() we read) is the collapsed single first-filter-per-column. Then loadData(skip, limit, order, d) passes that collapsed filter.
@https://github.com/revolist/revogrid/blob/v4.23.22/src/plugins/filter/filter.plugin.tsx#L402
```
private async runFiltering() {
  const collection: FilterCollection = {};
  const filterProps = Object.keys(this.multiFilterItems);

  for (const prop of filterProps) {
    if (this.multiFilterItems[prop].length > 0) {
      const firstFilterItem = this.multiFilterItems[prop][0];   // ← only the FIRST item
```

### consequneces 
The infinityScroll loadData signature depends on FilterCollectionItem. So regardless of custom number filters, only the first condition ever reaches the server. 


