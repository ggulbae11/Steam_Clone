export function getDiscountPrice(price, discount){

if(!discount) return price

return (price * (100 - discount) / 100).toFixed(2)

}