function maximumSwap(num: number): number {
  const arr=[...String(num)]
  for(let i = 0 ; i< arr.length ; i++){
    let maxIdx=i
    for(let j = i+1 ; j<arr.length ; j++){
      if(arr[j]) >= arr[maxIdx]{
        maxIdx=j
      }
      
  }
    if(arr[maxIdx] > arr[i]){
      [arr[i] , arr[maxIdx]] = [arr[maxIdx] , arr[i]]
      return +arr.join("")
    }
  }
  
  return num
}
