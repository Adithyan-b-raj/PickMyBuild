export function formatPrice(rs: number): string {
  return `₹${rs.toLocaleString("en-IN")}`;
}

export function prebookUrl(productName: string): string {
  const phone = "918590714966";
  const message = encodeURIComponent(`Hi, I'm interested in pre-booking the ${productName}. Please share more details.`);
  return `https://wa.me/${phone}?text=${message}`;
}

export const PIONEER_CODES: Record<string, { message: string }> = {
  "HELLO": { message: "Welcome to PickMyBuild!" },
  "FIRSTBUILD": { message: "Enjoy your first build with a special discount!" }
};
