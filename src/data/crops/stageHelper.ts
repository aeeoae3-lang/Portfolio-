export function cropStages(slug: string) {
  return {
    imageUrl: `/assets/crops/${slug}_mature.jpg`,
    seedImageUrl: `/assets/crops/${slug}_seed.jpg`,
    floweringImageUrl: `/assets/crops/${slug}_flower.jpg`,
    matureImageUrl: `/assets/crops/${slug}_mature.jpg`
  };
}
