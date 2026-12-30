from sortedcontainers import SortedList

# heap = [5, 2, 8, 1]

# heapq.heapify(heap)       # O(n)
# heapq.heappush(heap, 3)   # O(log n)
# heapq.heappop(heap)       # O(log n)
# heap[0]                  # O(1)

class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        list = SortedList()
        out=[]
        for j, n in enumerate(nums):
            list.add(n);
            if j >= k:
                list.remove(nums[j-k])
            if j >= k-1:
                out.append(list[-1])
        return out
