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


// second (greedy)
function maximumSwap(num: number): number {
  const nums = [...String(num)]
  let maxDigit = "0"
  let maxIndex = -1
  let swapIndex = -1
  let swapToIndex = -1

  for(let i = nums.length-1 ; i>=0 ; i--){
    if(nums[i]>maxDigit){
      maxDigit = nums[i]
      maxIndex = i
    }
    if(nums[i]<maxDigit){
      swapIndex = i 
      swapToIndex = maxIndex
    }
    
  }
  [nums[swapIndex],nums[swapToIndex]]=[nums[swapToIndex] , nums[swapIndex]]

  return +nums.join("")
}

