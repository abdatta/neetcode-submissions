from collections import deque


class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        dq = deque()
        out = []
        for j, n in enumerate(nums):
            while len(dq) > 0 and dq[-1][0] <= n:
                dq.pop()
            dq.append([n, j]);
            if j - dq[0][1] >= k:
                dq.popleft()
            if j >= k-1:
                out.append(dq[0][0])
        return out
