
function majorityElement(nums) {
  const freq = {};
  const limit = Math.floor(nums.length / 2); // integer division

  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];

    if (freq[x] === undefined) {
      freq[x] = 1;
    } else {
      freq[x]++;
    }

    if (freq[x] > limit) {
      return x;
    }
  }
  return -1
}

let arr = [3,2,3]
console.log(majorityElement(arr))