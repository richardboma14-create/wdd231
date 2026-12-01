export function getFavoriteResources(resources, favorites) {
    return resources.filter((resource) =>
        favorites.includes(resource.id)
    );
}