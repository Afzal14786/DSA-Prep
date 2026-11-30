# Tree Data Structure  

A **tree** is a collection of `nodes` and `edges` and one of the node is selected as _**root node**_ and rest all the nodes are divided into disjoint subsets and each subset is a tree or sub-tree .  

![Tree Terminology](../assets/root_terminology.png)

### Terminology Of A Tree  

1   ***root***  : _The topmost node of the tree_ . 

-   _e.g `A` in the above tree_ .

2   ***parent*** : A parent node is a node in which one or more than one node is connected to it . 

-   _e.g `B` is the parent of node `E` and node `F`_

3   ***child*** : A child node is a node that is directly connected to another node, which is called it's parent .

-   _e.g node `E` is the child of `B` ._

4   ***siblings*** : _The siblings are the direct child of a parent node, or in other word the sibling node share same parent node_ . 

-   _e.g node `E` and node `F` are the siblings and both have same parent node `B`_ .

5   ***descendant*** : _A descendant of a node is any node that can be reached by repeatedly moving from a parent to a child . This include the node's children, it's grand-children or it's great grand-childrens_ . 

-   _e.g Descendant of `B` is [`N`, `J`, `K`, `F`]_ .

6   ***ancestors*** : _An ancestor of a node is any node on the path from that node to the root_ . 

-   _e.g from node `O` to root `A`, path = [`O`, `L`, `H`, `D`, `A`]_ .

7   ***degree of node*** : _Number of direct children of a node_ . 

-   _e.g deg(`B`) = 2, because node `B` having two direct children & deg(`D`) = 3, because node `D` having 3 direct children_ .

8   ***external node / leaf node*** : _All the node which have 0 nodes, means the last generation_ . 

-   _e.g nodes `E`, `N`, `K`, `C`, `G`, `O`, `P`, `M` & `I` are the leaf node or external node bacause they don't have any child or they are not parent_ .

9   ***internal node / non-leaf node*** : _A node which have one or more than one childre_ .

-   _e.g nodes `B`, `F`, `J` `L`, `H` & `D` are the internal node, because all the nodes have either one children node or more than one or in other word, they are the parent of one or more than one children_ .

10   ***levels*** : _The level of a node is nothing but it's distance from the root . The level concept is very closely related to depth of a node_ .

-   _e.g_
-   The **root node** is at **Level 0**.
-   The children of the root are at **Level 1**.
-   Their children are at **Level 2**, and so on.

11   ***height*** : _The height is the length of the **longest path** from the **root node** to a **leaf node**. It represent the overall tallness of the tree ._ 

-   **Height Of A Node :** The height of a specific node is the length of the longest path from that node down to a leaf node in its subtree.

-   **Height of a Tree:** The height of the entire tree is the height of its root node.

12   ***forest*** : **The collection of sub-trees are nothing but a forest.**  

### [Binary Tree](./binary_tree/binarytree.h)
_A tree where every node can have either `0`, `1` or at most `2` children nodes_ .  

![Binary Tree](../assets/binary_trees.png)

**Nodes Can Be Labbeled & Unlabbeled**  

![Labbeled & Unlabbeled Binary Tree](../assets/labbeled_&_unlabbled.png)  


### Number of binary tree using nodes  
_**Unlabbled Nodes**_  
_Using unlabbled how many binary trees can be generated ?_ . **Means that if we have `n` nodes then how many binary trees can be formed ?**  

_Using a formula name as **catalon number**, we can actually find out, the number of trees can be formed if we have number of nodes_  

**example:**  _if we have `3` unlabbled nodes, then we can actually formed `5` binary trees, and if we have `4` unlabbled nodes then we can actually generate total `14` number of binary trees._  

**Formula =** ![Catalon Formula](../assets/catalon_formula.svg)  

**Here is the recursive formula =**![Recursive Catalon Number](../assets/catalon_recursive_formula.svg)  

_**Labbled Nodes**_  
_using labbled nodes, also if we have `n` labbled nodes, then what will be the number of binary trees can be formed ?_ . We can use the same `catalon formula` but with some modification, because every labble nodes have `n` shapes, so there will be total.  

catalon number * n!, means  
![catalon numbers](../assets/catalon_formula.svg) * $N!$  

**What will be the number of trees with maximum height ?**  _for this we can use following formula_  
___No of trees with maximum heights =___ $2^{n-1}$  

### Number Of Nodes In A Binary Tree  

If we have height of a binary tree, then how many(min or max) numbers of nodes will be in the binary tree.  

-   **Minimum Number Of Nodes (N)=**  $H + 1$ _where `H` represent the given height of the tree._  
-   **Maximum Number Of Nodes (N)=**  $2^{H+1}-1$  _where `H` represent the given height of the tree._  

### Height Of A Binary Tree
If we have number of nodes, given then what will be max or min height of the binary tree .  

-   **Minimum Heigth (H)=** $\log_2 (N+1) - 1$    
-   **Maximum Height (H)=** $N-1$ _where `N` represent the number of nodes in the binary tree._  

### Internel Nodes (Non-Leaf Nodes) & External Nodes(Lead Nodes)  

In a binary tree, `deg(0)` means the external nodes, means there is no child node of a parent node .  
So the following formula is always true :  

-   `deg(2)` = A node which have 2 child nodes,  
-   `deg(0) = deg(2) + 1`  

### Strict Binary Tree  

_A strict binary tree also known as proper or complete binary tree . In strict binary tree, a node can have minimum `0` or maximum `2` child nodes_ . **either just 0 or 2 .**  

![Strict Binary Tree](../assets/strict_binary_tees.png)  

In the above mention image if you check, the root node `A` has 2 child nodes, `B` & `C` in the first image, where as `B` & `C` does not have any child node, means  

-   **deg(A) = 2**
-   **deg(B) = 0**
-   **deg(C) = 0**  

And again if you see the second image, which has total `5` nodes in the binary tree, in this, root node `A` has 2 child node and one of the child node `C` has `2` child nodes such as node `D` & node `E` . Hence we can say that :  

-   **deg(A) = 2**
-   **deg(B) = 0**
-   **deg(C) = 2**
-   **deg(D) = 0**
-   **deg(E) = 0**  

### No Of Nodes In Strict Binary Trees  

If we have height (H) is given then how many number of nodes will be there in the strict binary tree :  

-   **maximum no of nodes(N) =**    $2^{H+1} - 1$
-   **minimum no of nodes(N) =**    $2 \cdot H + 1$  

### Height Of A Strict Binary Tree  

If we have nodes (N) then what will be the height of the strict binary tree :  

-   **maximum height (H) =**  $\frac{N-1}{2}$
-   **minimum height (H) =**  $\log_2 (N+1) - 1$  

### Internel (Non-Lead Nodes) v/s External (Leaf Node)  

The following formula is always same, means the number of external nodes in strict binary tree is always :  

-   ___external_node (e) = internal_node(i) + 1___  


### N-Ary Trees  

_In N-Ary Trees, `N` is the degree of tree and every nodes can have at most N child nodes, not more than N ._  

Let say we have **3-ary tree**, means that every node can hace either ${0, 1, 2, or 3}$ child nodes . **_e.g_**   

![n-ary-tree](../assets/n-ary_tree.png)  

Now, in the image, the very first image has a root node `A` and it has `3` child nodes, which are `B`, `C` & `D` and every node have capacity of 3 child nodes, but the node `B` and the node `D` have only 2 child nodes and node `C` does not even a child, _feeling bad for node `C` ._  

In the same image, if you look into the second tree, it is also a 3-ary tree, means each node have a capacity of 3 child nodes .  

### Strict N-ary Binary Tree  

In strict N-ary binary tree, every node can have either ${0 or N}$ child .  
In the above image, since the second tree is 3-ary tree, so every node has either 0 or exactly N child node, so the second tree is not following the condition of a strict binary tree, thus it is not a strict binary tree .  

### Number of nodes in strict binary tree  
If we have height of the tree, then what will be the number of nodes in the strict binary tree .  

-   **maximum number of nodes (N) =** $\frac {N^ {H+1} - 1}{N-1}$
-   **minimum number of nodes (N) =** $N \cdot H + 1$  
> _Note: `n` is for n-ARY & `N` for number of nodes_  

### Height of a strict binary tree  
If we have number of nodes, then what will be the height of the strict binary tree .  
-   **maximum height (H) =** $\frac {N+1}{N}$  
-   **minimum height (H) =** $log_n[n * (N-1) + 1] - 1$  
> _Note: `n` is for n-ARY & `N` for number of nodes_  

### Internal (Leaf Node) & External (Non-Lead Node)  

In the strict binary tree, the number of external nodes is always  
-   **external_node (e)** = $(N-1) + 1$  


### Representation Of Binary Tree  

_We can represent the binary tree using `arrays` and `linked`_ . But most often **linked representation** is used to represent the binary tree .  

### Linked Representation  

In linked representation, every [node](./binary_tree/Node.h) consist of three things,
-   **data**
-   **pointer to leftChild**
-   **pointer to rightChild**  

```cpp
class Node {
    Node *leftChild;    // pointer to leftChild
    int data;           // data 
    Node *rightChild;   // pointer to rightChild
};
```

**_note_** : if there are `N` nodes, then there will be `N+1` null pointers.   

_refer the following link for binarytree implementation with some important functions_  
[Here is representation of binary tree](./binary_tree/binarytree.h)

## Full Binary Tree v/s Complete Binary Tree  

### Full Binary Tree  
_A full binary tree of height `H` having the maximum number of nodes._ **Means**  
If a tree having height `H`, there for beign that tree as full binary tree, it must have total $2^{H+1} - 1$ number of nodes .  

**Example :** _let say the height of a tree is 3, then for beign a full binary tree, it must have total `15 Nodes` ._  

### Complete Binary Tree  
_A complete binary tree of height `H` will be a full binary tree upto `H-1` and at the last level the element should filled from `left` to `right` without skipping any element._  

**_Note_ : A full binary tree is always a complete binary tree, but a complete binary tree will never be full binary tree.**  

![full binary tree & complete binary tree](../assets/full_&_complete_btree.png) 

### Strict Complete Binary Tree OR Complete Tree  

_For Begin a strict complete binary tree, it must full fill the requirements of a strict tree as well as at the last level the element should filled from left to right such that there should not any blank spaces in the `array`._  

**Example :**  
![strict complete btree](../assets/strict_complete_btree.png)  


## Tree Traversal  
_Tree Traversal means visiting all the nodes of a tree._  
_There are 4 types of tree traversal_

-   **[_Inorder Traversal_](#inorder-traversal)**
-   **[_PreOrder Traversal_](#pre-order-traversal)**
-   **[_PostOrder Traversal_](#post-order-traversal)**
-   **[_LevelOrder Traversal_](#level-order-traversal)**  

**Example Tree :**  
![Example Binary Tree](../assets/binary_tree_example.png)

### Inorder Traversal  
_In Inorder Traversal, First Visit `Left`, `Root` then `Right`_ . 
In the above tree if we perform the `inorder` traversal then it look like

-   (D B E) A (F C G)

Means first left sub-tree, then root, then right-sub tree.  
Note: sub-tree it self is a tree.  

**Example :** for the above tree, left sub tree is (D B E) and it is a tree, so the inorder traversal also perform in it, and it's left child is `D` and and right child is `E`, so output look like: 
-   [D, B, E]

_Once the traveral is done, then go back to root, and then visit the node and then move to right sub-tree, and perform the same task as we have done in left-sub tree._  

> _Inorder Traversal Code Look Like_  
```cpp
void inorder_traversal(Node *current) {
    if (current != nullptr) {
        inorder_traversal(current->left);
        cout << current->data << " ";
        inorder_traversal(current->right);
    }
}
```

### Pre-Order Traversal  
_In pre-order traversal, first visit the `node`, then move to the `left` then move to the `right`_  
In the above tree if we perform the `pre-order traversal` then it look like  
> A, (B, D, E) (C, F, G)  

Means first visit the node, `A`, then move to the left sub-tree, since left sub-tree itself a tree, so in this case first visit node `B` then move to the left child `D` and then move to the right child `E` . Same procedure will apply for the right sub-tree.  

> _pre-order tree traversal_  
```cpp
void pre_order(Node *current) {
    if (current != nullptr) {
        cout << current-> data << " ";
        pre_order(current-> left);
        pre_order(current->right);
    }
}
```

### Post-Order Traversal  
_In post-order traversal, first move to the `left`, then move to the `right`  and then visit the `node`_  
In the above tree if we perform the `post-order traversal` then it look like  
> (D, E, B) (F, G, C) A   

Means first visit the left sub-tree and, then move to the right sub-tree, and then visit the node . In this case the traversal start from root node `A` and first move to the left sub-tree, since the left sub-tree itself a tree so the post-order traversal is also perform on the left sub-sub tree and move to the left child `D` and then visit right child `E` then visit the parent node `B` and once the left sub-tree tree is traversed, then move to the right sub-tree, and do the same thing .  

> post-order traversal  
```cpp
void post_order(Node *current) {
    if (current != nullptr) {
        post_current(current->left);
        post_current(current->right);
        cout << current-> data << " ";
    }
}
```

### Level-Order Traversal  
_In level order traversal all the nodes are visited level, by level, means first visit the `root` then it's left child `B`, then it's right child `C` and then visit the `B`'s left child which is `D` and then visit `D`'s sibling `E` and then move to the childs of Node `C`, visit `E` and then it's sibling `F` ._  

If we perform level order in the above tree then it look like,
> [A, B, C, D, E, F]  

> _level order tree traversal_  
_Note:_ For performing level order, we use iterative approach, using queue, we can implement the level order traversal.  

```cpp
void level_order(Node *current) {
    queue<Node *> que;
    cout << current-> data << " ";
    que.push(current);

    while (!que.empty()) {
        Node *temp = que.front();
        que.pop();
        if (temp->left) {
            cout << temp->data << " ";
            que.push(temp);
        }

        if (temp->right) {
            cout << temp->data << " ";
            que.push(temp);
        }
    }
}
```  

### Iterative approach for traversals  

**Iterative Inorder Traversals**  
_Note:_ Using stack we'll solve this iterative approach.  

```cpp
void iterative_preorder(Node *current) {
    stack<Node *> st;   // Pointer of stack

    while (current != nullptr && !st.empty()) {
        if (curent != nullptr) {
            // 1. Print the data 
            cout << current-> data << " ";
            // 2. Push the current into the stack
            st.push(current);
            // 3. Move left
            current = current->left;
        } else {
            current = st.top();
            st.pop();
            current = current->right;
        }
    }
}
``` 

**Iterative post order traversals**  
_Note:_ Using stack we'll solve this iterative approach.  

```cpp
void iterative_inorder(Node *current) {
    stack<Node *> st;

    while (current != nullptr && !st.empty()) {
        if (current != nullptr) {
            // 1. Go to left, before push the node
            st.push(current);
            current = current->left;
        } else {
            current = st.top();
            st.pop();
            cout << current->data << " ";
            current = current->right;
        }
    }
}
```  

**Iterative Post Order Traversals**  
_Note:_ Using 2 stack we'll solve this iterative approach.  

```cpp
void iterative_postOrder(Node *current) {
    
    if (current == nullptr) {
        return;
    }
    
    stack<Node *> s1;
    stack<Node *> s2;

    s1.push(current);

    while (!s1.empty()) {
        Node *crr = s1.top();
        s1.pop();
        s2.push(crr);

        if (crr->left) {
            s1.push(crr->left);
        }

        if (crr->right) {
            s1.push(crr->right);
        }
    }

    while (!s2.empty()) {
        Node *crr = s2.top();
        s2.pop();
        coout << crr->data << " ";
    }
}
``` 

**More about other trees** 
-   **[Binary Search Tree (BST)](./BST/README.md)**
-   **[AVL Trees](./AVL/README.md)**

<!-- BEGIN GENERATED CODE INDEX -->
## Code index

Open a file below to view its implementation. Multiple approaches for a problem may be kept together in the same file.

### Files in this section

- [tree.cpp](tree.cpp)

### `binary_tree`

- [binary_tree/binarytree.h](binary_tree/binarytree.h)
- [binary_tree/main.cpp](binary_tree/main.cpp)
- [binary_tree/Node.h](binary_tree/Node.h)

### `binary_tree/traversal`

- [binary_tree/traversal/main.cpp](binary_tree/traversal/main.cpp)
- [binary_tree/traversal/node.h](binary_tree/traversal/node.h)
- [binary_tree/traversal/travel_tree.h](binary_tree/traversal/travel_tree.h)

### `binary_tree/traversal/iterative`

- [binary_tree/traversal/iterative/main.cpp](binary_tree/traversal/iterative/main.cpp)

### `binary_tree/traversal/questions`

- [binary_tree/traversal/questions/balanced-binary-tree.cpp](binary_tree/traversal/questions/balanced-binary-tree.cpp)
- [binary_tree/traversal/questions/binary-search-tree-to-greater-sum-tree.cpp](binary_tree/traversal/questions/binary-search-tree-to-greater-sum-tree.cpp)
- [binary_tree/traversal/questions/binary-tree-diameter.cpp](binary_tree/traversal/questions/binary-tree-diameter.cpp)
- [binary_tree/traversal/questions/binary-tree-level-order-traversal-ii.cpp](binary_tree/traversal/questions/binary-tree-level-order-traversal-ii.cpp)
- [binary_tree/traversal/questions/binary-tree-maximum-path-sum.cpp](binary_tree/traversal/questions/binary-tree-maximum-path-sum.cpp)
- [binary_tree/traversal/questions/binary-tree-paths.cpp](binary_tree/traversal/questions/binary-tree-paths.cpp)
- [binary_tree/traversal/questions/binary-tree-zigzag-level-order-traversal.cpp](binary_tree/traversal/questions/binary-tree-zigzag-level-order-traversal.cpp)
- [binary_tree/traversal/questions/bottom-view-of-binary-tree.cpp](binary_tree/traversal/questions/bottom-view-of-binary-tree.cpp)
- [binary_tree/traversal/questions/boundary-traversal-of-binary-tree.cpp](binary_tree/traversal/questions/boundary-traversal-of-binary-tree.cpp)
- [binary_tree/traversal/questions/construct-binary-tree-from-inorder-and-postorder-traversal.cpp](binary_tree/traversal/questions/construct-binary-tree-from-inorder-and-postorder-traversal.cpp)
- [binary_tree/traversal/questions/construct-binary-tree-from-preorder-and-inorder-traversal.cpp](binary_tree/traversal/questions/construct-binary-tree-from-preorder-and-inorder-traversal.cpp)
- [binary_tree/traversal/questions/count-complete-tree-nodes.cpp](binary_tree/traversal/questions/count-complete-tree-nodes.cpp)
- [binary_tree/traversal/questions/depth-of-binary-tree.cpp](binary_tree/traversal/questions/depth-of-binary-tree.cpp)
- [binary_tree/traversal/questions/diameter-of-binary-tree.cpp](binary_tree/traversal/questions/diameter-of-binary-tree.cpp)
- [binary_tree/traversal/questions/find-bottom-left-tree-value.cpp](binary_tree/traversal/questions/find-bottom-left-tree-value.cpp)
- [binary_tree/traversal/questions/flatten-binary-tree-to-linked-list.cpp](binary_tree/traversal/questions/flatten-binary-tree-to-linked-list.cpp)
- [binary_tree/traversal/questions/getPath.cpp](binary_tree/traversal/questions/getPath.cpp)
- [binary_tree/traversal/questions/inorder.cpp](binary_tree/traversal/questions/inorder.cpp)
- [binary_tree/traversal/questions/left-view-of-binary-tree.cpp](binary_tree/traversal/questions/left-view-of-binary-tree.cpp)
- [binary_tree/traversal/questions/levelorder.cpp](binary_tree/traversal/questions/levelorder.cpp)
- [binary_tree/traversal/questions/lowest-common-ancestor-of-a-binary-tree.cpp](binary_tree/traversal/questions/lowest-common-ancestor-of-a-binary-tree.cpp)
- [binary_tree/traversal/questions/maximum-level-sum-of-a-binary-tree.cpp](binary_tree/traversal/questions/maximum-level-sum-of-a-binary-tree.cpp)
- [binary_tree/traversal/questions/maximum-width-of-binary-tree.cpp](binary_tree/traversal/questions/maximum-width-of-binary-tree.cpp)
- [binary_tree/traversal/questions/merge-two-binary-trees.cpp](binary_tree/traversal/questions/merge-two-binary-trees.cpp)
- [binary_tree/traversal/questions/minimum-distance-between-bst-nodes.cpp](binary_tree/traversal/questions/minimum-distance-between-bst-nodes.cpp)
- [binary_tree/traversal/questions/path-sum-ii.cpp](binary_tree/traversal/questions/path-sum-ii.cpp)
- [binary_tree/traversal/questions/path-sum.cpp](binary_tree/traversal/questions/path-sum.cpp)
- [binary_tree/traversal/questions/postorder.cpp](binary_tree/traversal/questions/postorder.cpp)
- [binary_tree/traversal/questions/preorder.cpp](binary_tree/traversal/questions/preorder.cpp)
- [binary_tree/traversal/questions/range-sum-of-bst.cpp](binary_tree/traversal/questions/range-sum-of-bst.cpp)
- [binary_tree/traversal/questions/right-view-of-binary-tree.cpp](binary_tree/traversal/questions/right-view-of-binary-tree.cpp)
- [binary_tree/traversal/questions/root-to-leaf-paths.cpp](binary_tree/traversal/questions/root-to-leaf-paths.cpp)
- [binary_tree/traversal/questions/same-tree.cpp](binary_tree/traversal/questions/same-tree.cpp)
- [binary_tree/traversal/questions/subtree-of-another-tree.cpp](binary_tree/traversal/questions/subtree-of-another-tree.cpp)
- [binary_tree/traversal/questions/sum-root-to-leaf-numbers.cpp](binary_tree/traversal/questions/sum-root-to-leaf-numbers.cpp)
- [binary_tree/traversal/questions/symmetric-tree.cpp](binary_tree/traversal/questions/symmetric-tree.cpp)
- [binary_tree/traversal/questions/top-view-of-binary-tree.cpp](binary_tree/traversal/questions/top-view-of-binary-tree.cpp)
- [binary_tree/traversal/questions/TreeNode.h](binary_tree/traversal/questions/TreeNode.h)
- [binary_tree/traversal/questions/valid-binary-search-tree.cpp](binary_tree/traversal/questions/valid-binary-search-tree.cpp)
- [binary_tree/traversal/questions/vertical-order-traversal-of-a-binary-tree.cpp](binary_tree/traversal/questions/vertical-order-traversal-of-a-binary-tree.cpp)

### `binary_tree/traversal/recursive`

- [binary_tree/traversal/recursive/inorder.h](binary_tree/traversal/recursive/inorder.h)
- [binary_tree/traversal/recursive/postorder.h](binary_tree/traversal/recursive/postorder.h)
- [binary_tree/traversal/recursive/preorder.h](binary_tree/traversal/recursive/preorder.h)

<!-- END GENERATED CODE INDEX -->
