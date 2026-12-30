from collections import deque


class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        dqi = deque()
        out = []
        for j, n in enumerate(nums):
            while dqi and nums[dqi[-1]] <= n:
                dqi.pop()
            dqi.append(j);
            if j - dqi[0] >= k:
                dqi.popleft()
            if j >= k-1:
                out.append(nums[dqi[0]])
        return out
