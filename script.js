// Global state management
class ConnectSphereApp {
    constructor() {
        this.currentUser = {
            id: 1,
            name: 'John Doe',
            email: 'john.doe@email.com',
            profilePic: 'https://via.placeholder.com/50'
        };
        
        this.posts = [];
        this.notifications = [
            { id: 1, user: 'Sarah Wilson', action: 'liked your post', time: '2 minutes ago', read: false },
            { id: 2, user: 'Mike Johnson', action: 'commented on your post', time: '5 minutes ago', read: false },
            { id: 3, user: 'Emily Davis', action: 'started following you', time: '1 hour ago', read: true }
        ];
        
        this.messages = [
            { id: 1, from: 'Sarah Wilson', message: 'Hey! Saw your post about hiking...', time: '10:30 AM', unread: true },
            { id: 2, from: 'Team Group Chat', message: 'New event scheduled for Friday', time: '9:15 AM', unread: false }
        ];
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadInitialPosts();
        this.updateNotificationsCount();
        this.updateMessagesCount();
        this.setupSearch();
        this.setupProfileMenu();
    }
    
    // Event binding
    bindEvents() {
        // Post creation
        document.getElementById('postInput').addEventListener('input', (e) => {
            this.togglePostButton(e.target.value.trim() !== '');
        });
        
        document.getElementById('createPostBtn').addEventListener('click', () => {
            this.openPostModal();
        });
        
        // Post action buttons
        document.querySelectorAll('.post-action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handlePostAction(e.target.dataset.type);
            });
        });
        
        // Navigation
        document.querySelectorAll('.sidebar-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchSection(e.target.dataset.section);
            });
        });
        
        // Notifications
        document.getElementById('notificationsBtn').addEventListener('click', () => {
            this.toggleNotificationsPanel();
        });
        
        document.getElementById('messagesBtn').addEventListener('click', () => {
            this.openMessages();
        });
        
        // Modal handling
        document.getElementById('addMediaBtn').addEventListener('click', () => {
            document.getElementById('mediaUpload').click();
        });
        
        document.getElementById('mediaUpload').addEventListener('change', (e) => {
            this.handleMediaUpload(e);
        });
        
        document.getElementById('publishPost').addEventListener('click', () => {
            this.publishPost();
        });
        
        document.getElementById('cancelPost').addEventListener('click', () => {
            this.closePostModal();
        });
        
        // Close modals
        document.querySelector('.close-modal').addEventListener('click', () => {
            this.closePostModal();
        });
        
        document.querySelector('.close-panel').addEventListener('click', () => {
            this.closeNotificationsPanel();
        });
        
        // Close on outside click
        document.addEventListener('click', (e) => {
            this.handleOutsideClick(e);
        });
        
        // Post interactions
        document.addEventListener('click', (e) => {
            if (e.target.closest('.action-btn')) {
                this.handlePostInteraction(e);
            }
        });
        
        // Comments
        document.addEventListener('keypress', (e) => {
            if (e.target.classList.contains('comment-input-field')) {
                if (e.key === 'Enter') {
                    this.addComment(e.target);
                }
            }
        });
    }
    
    // Post management
    loadInitialPosts() {
        const initialPosts = [
            {
                id: 1,
                author: 'Sarah Wilson',
                avatar: 'https://via.placeholder.com/45',
                content: 'Just finished an amazing hiking trip in the mountains! The views were breathtaking. Anyone else love weekend adventures?',
                media: 'https://via.placeholder.com/500x300',
                mediaType: 'image',
                timestamp: '2 hours ago',
                likes: 24,
                comments: 8,
                shares: 3,
                liked: false,
                privacy: 'Public'
            },
            {
                id: 2,
                author: 'Mike Johnson',
                avatar: 'https://via.placeholder.com/45',
                content: 'Working on a new web project and loving the process! #WebDevelopment #CodingLife',
                media: null,
                mediaType: null,
                timestamp: '4 hours ago',
                likes: 15,
                comments: 5,
                shares: 1,
                liked: true,
                privacy: 'Friends'
            },
            {
                id: 3,
                author: 'Emily Davis',
                avatar: 'https://via.placeholder.com/45',
                content: 'Started a new book club! Looking for recommendations on modern fiction. What should we read next?',
                media: null,
                mediaType: null,
                timestamp: '6 hours ago',
                likes: 32,
                comments: 12,
                shares: 7,
                liked: false,
                privacy: 'Public'
            }
        ];
        
        this.posts = initialPosts;
        this.renderPosts();
    }
    
    renderPosts(posts = this.posts) {
        const feed = document.getElementById('postsFeed');
        feed.innerHTML = '';
        
        posts.forEach(post => {
            const postElement = this.createPostElement(post);
            feed.appendChild(postElement);
        });
    }
    
    createPostElement(post) {
        const postDiv = document.createElement('div');
        postDiv.className = 'post';
        postDiv.dataset.postId = post.id;
        
        const mediaHtml = post.media ? 
            `<div class="post-media">
                ${post.mediaType === 'image' ? 
                    `<img src="${post.media}" alt="Post media">` :
                    `<video controls><source src="${post.media}" type="video/mp4"></video>`
                }
            </div>` : '';
        
        const commentsHtml = `
            <div class="comments-section" style="display: none;">
                <div class="comment-input">
                    <img src="${this.currentUser.profilePic}" alt="You">
                    <input type="text" class="comment-input-field" placeholder="Write a comment...">
                </div>
                <div class="comment-list">
                    <div class="comment">
                        <img src="https://via.placeholder.com/32" alt="User">
                        <div class="comment-content">
                            <span class="comment-author">Alex Turner</span>
                            Great photo! Where was this taken?
                            <br><small style="color: #65676b;">1 minute ago</small>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        postDiv.innerHTML = `
            <div class="post-header">
                <img src="${post.avatar}" alt="${post.author}">
                <div class="post-author">
                    <strong>${post.author}</strong>
                    <small>${post.timestamp}</small>
                </div>
                <span class="post-privacy">${post.privacy}</span>
            </div>
            <div class="post-content">${post.content}</div>
            ${mediaHtml}
            <div class="post-actions-bar">
                <button class="action-btn ${post.liked ? 'liked' : ''} like" data-action="like">
                    <i class="fas fa-thumbs-up"></i>
                    <span>Like</span>
                </button>
                <button class="action-btn" data-action="comment">
                    <i class="fas fa-comment"></i>
                    <span>Comment</span>
                </button>
                <button class="action-btn" data-action="share">
                    <i class="fas fa-share"></i>
                    <span>Share</span>
                </button>
            </div>
            <div class="post-stats">
                <span>${post.likes} likes</span>
                <span>${post.comments} comments</span>
                <span>${post.shares} shares</span>
            </div>
            ${commentsHtml}
        `;
        
        return postDiv;
    }
    
    // Post interactions
    handlePostInteraction(e) {
        const button = e.target.closest('.action-btn');
        const post = button.closest('.post');
        const postId = parseInt(post.dataset.postId);
        const action = button.dataset.action;
        
        const postData = this.posts.find(p => p.id === postId);
        
        switch(action) {
            case 'like':
                this.toggleLike(postData, post);
                break;
            case 'comment':
                this.toggleComments(post);
                break;
            case 'share':
                this.sharePost(postData);
                break;
        }
    }
    
    toggleLike(postData, postElement) {
        postData.liked = !postData.liked;
        postData.likes += postData.liked ? 1 : -1;
        
        const likeButton = postElement.querySelector('.action-btn.like');
        const likeCount = postElement.querySelector('.post-stats span:first-child');
        
        likeButton.classList.toggle('liked', postData.liked);
        likeButton.innerHTML = `
            <i class="fas fa-thumbs-up"></i>
            <span>${postData.liked ? 'Unlike' : 'Like'}</span>
        `;
        
        likeCount.textContent = `${postData.likes} likes`;
        
        // Animate like
        if (postData.liked) {
            likeButton.style.transform = 'scale(0.95)';
            setTimeout(() => {
                likeButton.style.transform = 'scale(1)';
            }, 150);
        }
    }
    
    toggleComments(postElement) {
        const commentsSection = postElement.querySelector('.comments-section');
        commentsSection.style.display = commentsSection.style.display === 'none' ? 'block' : 'none';
        
        // Auto-focus comment input if opening
        if (commentsSection.style.display === 'block') {
            const commentInput = commentsSection.querySelector('.comment-input-field');
            setTimeout(() => commentInput.focus(), 100);
        }
    }
    
    addComment(commentInput) {
        if (!commentInput.value.trim()) return;
        
        const comment = {
            author: this.currentUser.name,
            avatar: this.currentUser.profilePic,
            content: commentInput.value.trim(),
            timestamp: 'Just now'
        };
        
        const post = commentInput.closest('.post');
        const commentList = commentInput.closest('.comments-section').querySelector('.comment-list');
        const postData = this.posts.find(p => p.id === parseInt(post.dataset.postId));
        
        // Create comment element
        const commentElement = document.createElement('div');
        commentElement.className = 'comment';
        commentElement.innerHTML = `
            <img src="${comment.avatar}" alt="${comment.author}">
            <div class="comment-content">
                <span class="comment-author">${comment.author}</span>
                ${comment.content}
                <br><small style="color: #65676b;">${comment.timestamp}</small>
            </div>
        `;
        
        commentList.appendChild(commentElement);
        postData.comments++;
        
        // Update comment count
        const commentCount = post.querySelector('.post-stats span:nth-child(2)');
        commentCount.textContent = `${postData.comments} comments`;
        
        commentInput.value = '';
    }
    
    sharePost(postData) {
        if (confirm('Share this post to your feed?')) {
            // Simulate sharing
            alert('Post shared successfully!');
            postData.shares++;
            
            const postElement = document.querySelector(`[data-post-id="${postData.id}"]`);
            const shareCount = postElement.querySelector('.post-stats span:last-child');
            shareCount.textContent = `${postData.shares} shares`;
        }
    }
    
    // Post creation modal
    openPostModal() {
        document.getElementById('postModal').style.display = 'flex';
        document.getElementById('postText').focus();
    }
    
    closePostModal() {
        document.getElementById('postModal').style.display = 'none';
        document.getElementById('postText').value = '';
        document.getElementById('previewContainer').innerHTML = '';
        document.getElementById('mediaUpload').value = '';
        this.togglePostButton(false);
    }
    
    handlePostAction(type) {
        switch(type) {
            case 'photo':
            case 'video':
                this.openPostModal();
                document.getElementById('addMediaBtn').textContent = type === 'photo' ? 'Add Photo' : 'Add Video';
                break;
            case 'poll':
                this.createPoll();
                break;
            case 'event':
                this.createEvent();
                break;
        }
    }
    
    handleMediaUpload(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const previewContainer = document.getElementById('previewContainer');
        const isImage = file.type.startsWith('image/');
        const isVideo = file.type.startsWith('video/');
        
        if (!isImage && !isVideo) {
            alert('Please select an image or video file.');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            if (isImage) {
                previewContainer.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
            } else {
                previewContainer.innerHTML = `
                    <video controls style="max-width: 100%; max-height: 300px;">
                        <source src="${e.target.result}" type="${file.type}">
                    </video>
                `;
            }
        };
        
        reader.readAsDataURL(file);
    }
    
    publishPost() {
        const text = document.getElementById('postText').value.trim();
        const mediaPreview = document.getElementById('previewContainer').innerHTML;
        const mediaFile = document.getElementById('mediaUpload').files[0];
        
        if (!text && !mediaPreview) {
            alert('Please add some content to your post.');
            return;
        }
        
        // Create new post object
        const newPost = {
            id: Date.now(),
            author: this.currentUser.name,
            avatar: this.currentUser.profilePic,
            content: text,
            media: mediaFile ? URL.createObjectURL(mediaFile) : null,
            mediaType: mediaFile ? 
                (mediaFile.type.startsWith('image/') ? 'image' : 'video') : null,
            timestamp: 'Just now',
            likes: 0,
            comments: 0,
            shares: 0,
            liked: false,
            privacy: 'Public'
        };
        
        this.posts.unshift(newPost);
        this.renderPosts();
        
        // Reset form
        this.closePostModal();
        
        // Show success message
        this.showToast('Post published successfully!');
    }
    
    togglePostButton(hasContent) {
        const publishBtn = document.getElementById('publishPost');
        const postBtn = document.getElementById('createPostBtn');
        
        if (hasContent || document.getElementById('previewContainer').innerHTML) {
            publishBtn.disabled = false;
            postBtn.disabled = false;
        } else {
            publishBtn.disabled = true;
            postBtn.disabled = true;
        }
    }
    
    // Navigation and sections
    switchSection(section) {
        // Remove active class from all sidebar buttons
        document.querySelectorAll('.sidebar-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Add active class to clicked button
        event.target.classList.add('active');
        
        // Switch content based on section
        const mainContent = document.getElementById('mainContent');
        
        switch(section) {
            case 'feed':
                mainContent.innerHTML = mainContent.querySelector('.create-post').outerHTML + 
                    '<div class="posts-feed" id="postsFeed"></div>';
                this.renderPosts();
                this.bindEvents(); // Re-bind events
                break;
            case 'stories':
                mainContent.innerHTML = '<div class="stories-container"><h2>Stories Coming Soon!</h2></div>';
                break;
            case 'groups':
                mainContent.innerHTML = '<div class="groups-container"><h2>Your Groups</h2></div>';
                break;
            case 'marketplace':
                mainContent.innerHTML = '<div class="marketplace-container"><h2>Marketplace</h2></div>';
                break;
            case 'events':
                mainContent.innerHTML = '<div class="events-container"><h2>Events</h2></div>';
                break;
        }
    }
    
    // Notifications system
    toggleNotificationsPanel() {
        const panel = document.getElementById('notificationsPanel');
        panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
        
        if (panel.style.display === 'block') {
            this.renderNotifications();
        }
    }
    
    closeNotificationsPanel() {
        document.getElementById('notificationsPanel').style.display = 'none';
    }
    
    renderNotifications() {
        const panelBody = document.querySelector('.panel-body');
        panelBody.innerHTML = '';
        
        this.notifications.forEach(notification => {
            const notificationElement = document.createElement('div');
            notificationElement.className = `notification-item ${notification.read ? 'read' : 'unread'}`;
            notificationElement.innerHTML = `
                <img src="https://via.placeholder.com/40" alt="${notification.user}">
                <div>
                    <p><strong>${notification.user}</strong> ${notification.action}</p>
                    <small>${notification.time}</small>
                </div>
            `;
            
            notificationElement.addEventListener('click', () => {
                notification.read = true;
                this.updateNotificationsCount();
                notificationElement.classList.remove('unread');
                notificationElement.classList.add('read');
            });
            
            panelBody.appendChild(notificationElement);
        });
    }
    
    updateNotificationsCount() {
        const unreadCount = this.notifications.filter(n => !n.read).length;
        const badge = document.getElementById('notificationCount');
        
        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.style.display = 'inline';
        } else {
            badge.style.display = 'none';
        }
    }
    
    updateMessagesCount() {
        const unreadCount = this.messages.filter(m => m.unread).length;
        const badge = document.getElementById('messageCount');
        
        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.style.display = 'inline';
        } else {
            badge.style.display = 'none';
        }
    }
    
    openMessages() {
        // Simulate opening messages
        alert('Messages feature - Coming soon!\n\nCurrent unread messages: ' + 
              this.messages.filter(m => m.unread).length);
    }
    
    // Search functionality
    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        const searchResults = document.createElement('div');
        searchResults.className = 'search-results';
        searchResults.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border-radius: 0 0 8px 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            max-height: 300px;
            overflow-y: auto;
            display: none;
            z-index: 100;
        `;
        
        searchInput.parentNode.appendChild(searchResults);
        
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            if (query.length >= 2) {
                this.showSearchResults(query, searchResults);
            } else {
                searchResults.style.display = 'none';
            }
        });
        
        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim().length >= 2) {
                searchResults.style.display = 'block';
            }
        });
        
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
                searchResults.style.display = 'none';
            }
        });
    }
    
    showSearchResults(query, resultsContainer) {
        // Mock search results
        const mockResults = [
            { type: 'person', name: 'Sarah Wilson', username: '@sarahwilson', avatar: 'https://via.placeholder.com/40' },
            { type: 'group', name: 'Photography Lovers', members: '25.3k', avatar: 'https://via.placeholder.com/40' },
            { type: 'page', name: 'Tech News Daily', followers: '1.2M', avatar: 'https://via.placeholder.com/40' },
            { type: 'post', content: 'Just finished an amazing hiking trip...', author: 'Mike Johnson' }
        ].filter(item => 
            item.name.toLowerCase().includes(query.toLowerCase()) ||
            (item.content && item.content.toLowerCase().includes(query.toLowerCase()))
        );
        
        resultsContainer.innerHTML = mockResults.length ? 
            mockResults.map(result => `
                <div class="search-result-item" style="
                    padding: 12px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    border-bottom: 1px solid #f0f2f5;
                    cursor: pointer;
                    transition: background-color 0.3s;
                " onmouseover="this.style.background='#f8f9fa'" onmouseout="this.style.background='white'">
                    <img src="${result.avatar}" alt="${result.name}" style="
                        width: 40px;
                        height: 40px;
                        border-radius: 50%;
                        object-fit: cover;
                    ">
                    <div style="flex: 1;">
                        <div style="font-weight: 600; margin-bottom: 2px;">${result.name}</div>
                        ${result.type === 'person' ? `<div style="color: #65676b; font-size: 14px;">${result.username}</div>` :
                         result.type === 'group' ? `<div style="color: #65676b; font-size: 14px;">${result.members} members</div>` :
                         result.type === 'page' ? `<div style="color: #65676b; font-size: 14px;">${result.followers} followers</div>` :
                         `<div style="color: #65676b; font-size: 14px;">${result.author}</div>`}
                    </div>
                    ${result.type === 'person' ? 
                        `<button style="background: #42b883; color: white; border: none; padding: 4px 12px; border-radius: 6px; font-size: 12px;">Add Friend</button>` : ''}
                </div>
            `).join('') :
            `<div style="padding: 20px; text-align: center; color: #65676b;">No results found for "${query}"</div>`;
        
        resultsContainer.style.display = 'block';
    }
    
    // Profile menu
    setupProfileMenu() {
        const profileMenu = document.getElementById('profileMenu');
        const dropdown = document.getElementById('profileDropdown');
        
        profileMenu.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('show');
        });
        
        document.addEventListener('click', (e) => {
            if (!profileMenu.contains(e.target)) {
                dropdown.classList.remove('show');
            }
        });
        
        // Profile menu actions
        document.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const action = e.target.closest('a').textContent.trim().toLowerCase();
                
                switch(action) {
                    case 'profile':
                        this.openProfile();
                        break;
                    case 'settings':
                        this.openSettings();
                        break;
                    case 'logout':
                        this.logout();
                        break;
                }
                
                dropdown.classList.remove('show');
            });
        });
    }
    
    openProfile() {
        alert('Profile page - Coming soon!');
    }
    
    openSettings() {
        alert('Settings page - Coming soon!');
    }
    
    logout() {
        if (confirm('Are you sure you want to logout?')) {
            alert('Logging out...');
            // In a real app, redirect to login page
            window.location.href = '/login';
        }
    }
    
    // Utility functions
    handleOutsideClick(e) {
        const modal = document.getElementById('postModal');
        const notificationsPanel = document.getElementById('notificationsPanel');
        const dropdown = document.getElementById('profileDropdown');
        
        if (modal.style.display === 'flex' && !e.target.closest('.modal-content')) {
            this.closePostModal();
        }
        
        if (notificationsPanel.style.display === 'block' && !e.target.closest('.notifications-panel')) {
            this.closeNotificationsPanel();
        }
        
        if (dropdown.classList.contains('show') && !e.target.closest('#profileMenu')) {
            dropdown.classList.remove('show');
        }
    }
    
    showToast(message, duration = 3000) {
        // Create toast element
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #42b883;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 3000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
            word-wrap: break-word;
        `;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        // Animate in
        requestAnimationFrame(() => {
            toast.style.transform = 'translateX(0)';
        });
        
        // Remove after duration
        setTimeout(() => {
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, duration);
    }
    
    // Enhanced features
    createPoll() {
        const pollHtml = `
            <div id="pollModal" class="modal" style="display: flex;">
                <div class="modal-content" style="width: 90%; max-width: 500px;">
                    <div class="modal-header">
                        <h3>Create Poll</h3>
                        <button class="close-modal" style="font-size: 24px;">&times;</button>
                    </div>
                    <div class="modal-body">
                        <input type="text" id="pollQuestion" placeholder="Ask a question..." style="width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ccd0d5; border-radius: 8px;">
                        <div id="pollOptions">
                            <div class="poll-option">
                                <input type="text" placeholder="Option 1" class="poll-option-input">
                                <button type="button" class="remove-option" style="background: #e4a800; color: white; border: none; border-radius: 4px; padding: 4px 8px; margin-left: 10px;

                                ">×</button>
                            </div>
                            <div class="poll-option">
                                <input type="text" placeholder="Option 2" class="poll-option-input">
                                <button type="button" class="remove-option" style="background: #e4a800; color: white; border: none; border-radius: 4px; padding: 4px 8px; margin-left: 10px;">×</button>
                            </div>
                        </div>
                        <button type="button" id="addPollOption" style="background: #1877f2; color: white; border: none; padding: 8px 16px; border-radius: 6px; margin-top: 10px;">Add Option</button>
                    </div>
                    <div class="modal-footer">
                        <button class="cancel-btn">Cancel</button>
                        <button class="publish-btn" id="publishPoll">Create Poll</button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', pollHtml);
        document.getElementById('pollModal').style.display = 'flex';
        
        // Bind poll events
        document.getElementById('addPollOption').addEventListener('click', () => {
            const options = document.getElementById('pollOptions');
            const newOption = document.createElement('div');
            newOption.className = 'poll-option';
            newOption.innerHTML = `
                <input type="text" placeholder="Option ${options.children.length + 1}" class="poll-option-input">
                <button type="button" class="remove-option" style="background: #e4a800; color: white; border: none; border-radius: 4px; padding: 4px 8px; margin-left: 10px;">×</button>
            `;
            options.appendChild(newOption);
        });
        
        document.querySelectorAll('.remove-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.target.closest('.poll-option').remove();
            });
        });
        
        document.getElementById('publishPoll').addEventListener('click', () => {
            const question = document.getElementById('pollQuestion').value;
            const options = Array.from(document.querySelectorAll('.poll-option-input')).map(input => input.value).filter(v => v);
            if (question && options.length >= 2) {
                this.showToast('Poll created! (Feature simulation)');
                document.getElementById('pollModal').remove();
            }
        });
        
        // Close poll modal
        document.querySelector('#pollModal .close-modal').addEventListener('click', () => {
            document.getElementById('pollModal').remove();
        });
    }
    
    createEvent() {
        this.showToast('Event creation feature - Integrated with Google Calendar API in full version!');
    }
    
    // Enhanced Stories Section
    renderStories() {
        const storiesHtml = `
            <div class="stories-container">
                <h2 class="section-title">Stories</h2>
                <div class="stories-grid" id="storiesGrid">
                    <!-- Dynamic stories -->
                </div>
                <button class="add-story-btn" id="addStoryBtn">
                    <i class="fas fa-plus-circle"></i> Add Story
                </button>
            </div>
        `;
        document.getElementById('mainContent').innerHTML = storiesHtml;
        this.loadStories();
    }
    
    loadStories() {
        const sampleStories = [
            { id: 1, user: 'Sarah Wilson', avatar: 'https://via.placeholder.com/60', story: 'https://via.placeholder.com/300x500?text=Story+1' },
            { id: 2, user: 'Mike Johnson', avatar: 'https://via.placeholder.com/60', story: 'https://via.placeholder.com/300x500?text=Story+2' },
            { id: 3, user: 'Emily Davis', avatar: 'https://via.placeholder.com/60', story: 'https://via.placeholder.com/300x500?text=Story+3' },
            { id: 4, user: 'You', avatar: this.currentUser.profilePic, story: null, isOwn: true }
        ];
        
        const grid = document.getElementById('storiesGrid');
        sampleStories.forEach(story => {
            const storyEl = document.createElement('div');
            storyEl.className = `story-item ${story.isOwn ? 'add-story' : ''}`;
            storyEl.innerHTML = `
                <div class="story-ring ${story.isOwn ? 'add-ring' : ''}">
                    <img src="${story.avatar}" alt="${story.user}">
                </div>
                <span>${story.user}</span>
            `;
            storyEl.addEventListener('click', () => {
                if (story.isOwn) {
                    this.addStory();
                } else {
                    this.viewStory(story);
                }
            });
            grid.appendChild(storyEl);
        });
    }
    
    addStory() {
        this.showToast('Upload photo/video for your 24h story!');
    }
    
    viewStory(story) {
        this.showToast(`Viewing ${story.user}\'s story! (Full viewer with swipe gestures in pro version)`);
    }
    
    // Groups Section
    renderGroups() {
        const groupsHtml = `
            <div class="groups-container">
                <div class="section-header">
                    <h2>Your Groups</h2>
                    <button class="create-group-btn">Create Group</button>
                </div>
                <div class="groups-grid">
                    <div class="group-card">
                        <img src="https://via.placeholder.com/200" alt="Photography">
                        <h3>Photography Lovers</h3>
                        <p>1.2k members • Active now</p>
                        <div class="group-actions">
                            <button class="group-btn primary">Open</button>
                            <button class="group-btn">Invite</button>
                        </div>
                    </div>
                    <!-- More groups -->
                </div>
                <div class="discover-section">
                    <h3>Discover Groups</h3>
                    <!-- Dynamic discover -->
                </div>
            </div>
        `;
        document.getElementById('mainContent').innerHTML = groupsHtml;
    }
    
    // Marketplace Section
    renderMarketplace() {
        const marketplaceHtml = `
            <div class="marketplace-container">
                <div class="marketplace-filters">
                    <select id="categoryFilter">
                        <option>All Categories</option>
                        <option>Electronics</option>
                        <option>Furniture</option>
                        <option>Clothing</option>
                    </select>
                    <input type="number" id="priceFilter" placeholder="Max Price">
                    <button id="filterBtn">Filter</button>
                </div>
                <div class="marketplace-grid" id="marketplaceGrid">
                    <!-- Listings -->
                </div>
            </div>
        `;
        document.getElementById('mainContent').innerHTML = marketplaceHtml;
        this.loadMarketplaceItems();
    }
    
    loadMarketplaceItems() {
        const items = [
            { id: 1, title: 'iPhone 14 Pro', price: '$800', img: 'https://via.placeholder.com/250x250?text=iPhone', location: 'New York' },
            { id: 2, title: 'Gaming Laptop', price: '$1200', img: 'https://via.placeholder.com/250x250?text=Laptop', location: 'LA' }
        ];
        const grid = document.getElementById('marketplaceGrid');
        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'marketplace-item';
            card.innerHTML = `
                <img src="${item.img}" alt="${item.title}">
                <h4>${item.title}</h4>
                <div class="price">${item.price}</div>
                <div class="location">${item.location}</div>
                <button class="buy-btn">Message Seller</button>
            `;
            grid.appendChild(card);
        });
    }
    
    // Events Section
    renderEvents() {
        const eventsHtml = `
            <div class="events-container">
                <h2>Events Near You</h2>
                <div class="calendar-preview">
                    <div class="calendar-header">
                        <button>←</button>
                        <span>October 2024</span>
                        <button>→</button>
                    </div>
                    <div class="calendar-grid">
                        <!-- Days -->
                    </div>
                </div>
                <div class="upcoming-events">
                    <h3>Upcoming</h3>
                    <div class="event-list">
                        <div class="event-item">
                            <div class="event-time">Fri, 11 Oct</div>
                            <h4>Tech Meetup</h4>
                            <p>Networking event</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('mainContent').innerHTML = eventsHtml;
    }
    
    // Messages Panel (Full Implementation)
    openMessages() {
        const messagesPanel = document.createElement('div');
        messagesPanel.id = 'messagesPanel';
        messagesPanel.className = 'messages-panel';
        messagesPanel.style.cssText = `
            position: fixed;
            top: 70px;
            right: 20px;
            width: 400px;
            height: 500px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.2);
            display: block;
            z-index: 1500;
            overflow: hidden;
        `;
        messagesPanel.innerHTML = `
            <div class="panel-header">
                <h3>Messages</h3>
                <button class="close-panel">×</button>
            </div>
            <div class="messages-list">
                ${this.messages.map(msg => `
                    <div class="message-thread ${msg.unread ? 'unread' : ''}">
                        <img src="https://via.placeholder.com/50" alt="${msg.from}">
                        <div class="thread-info">
                            <strong>${msg.from}</strong>
                            <p>${msg.message}</p>
                        </div>
                        <div class="thread-time">${msg.time}</div>
                    </div>
                `).join('')}
            </div>
            <div class="message-composer">
                <input type="text" placeholder="Search messages or start new...">
                <button>New Message</button>
            </div>
        `;
        document.body.appendChild(messagesPanel);
        
        document.querySelector('#messagesPanel .close-panel').addEventListener('click', () => {
            messagesPanel.remove();
        });
    }
    
    // Dark Mode Toggle
    toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        this.showToast(document.body.classList.contains('dark-mode') ? 'Dark mode activated' : 'Light mode activated');
    }
    
    // Reactions (Enhanced Like Button)
    showReactionsMenu(button) {
        const reactions = ['👍', '❤️', '😂', '😮', '😢', '😡'];
        const menu = document.createElement('div');
        menu.className = 'reactions-menu';
        menu.style.cssText = `
            position: absolute;
            bottom: 50px;
            left: 50%;
            transform: translateX(-50%);
            background: white;
            border-radius: 20px;
            padding: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            gap: 4px;
            z-index: 100;
        `;
        reactions.forEach(emoji => {
            const btn = document.createElement('button');
            btn.textContent = emoji;
            btn.style.cssText = 'background: none; border: none; font-size: 24px; cursor: pointer; padding: 4px;';
            btn.addEventListener('click', () => {
                this.addReaction(button.closest('.post'), emoji);
                menu.remove();
            });
            menu.appendChild(btn);
        });
        button.parentNode.appendChild(menu);
        
        setTimeout(() => menu.remove(), 3000);
    }
    
    addReaction(postEl, emoji) {
        const postData = this.posts.find(p => p.id === parseInt(postEl.dataset.postId));
        postData.reactions = postData.reactions || {};
        postData.reactions[emoji] = (postData.reactions[emoji] || 0) + 1;
        this.showToast(`${emoji} reaction added!`);
    }
    
    // Infinite Scroll for Posts
    setupInfiniteScroll() {
        let loading = false;
        window.addEventListener('scroll', () => {
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 1000 && !loading) {
                loading = true;
                setTimeout(() => {
                    this.loadMorePosts();
                    loading = false;
                }, 1000);
            }
        });
    }
    
    loadMorePosts() {
        const morePosts = [
            {
                id: this.posts.length + 1,
                author: 'New User',
                avatar: 'https://via.placeholder.com/45',
                content: 'Loading more content... Infinite scroll working!',
                timestamp: 'Just now',
                likes: 5,
                comments: 2,
                shares: 0,
                liked: false,
                privacy: 'Public'
            }
        ];
        this.posts.push(...morePosts);
        this.renderPosts(this.posts.slice(-3)); // Append only new ones
        this.showToast('Loaded more posts!');
    }
    
    // Emoji Picker (Global)
    showEmojiPicker(input) {
        const picker = document.createElement('div');
        picker.className = 'emoji-picker';
        picker.innerHTML = `
            <div class="emoji-grid">
                ${['😀','😂','❤️','👍','🔥','🎉','🥳','😎','🤔','😢'].map(emoji => `<span class="emoji">${emoji}</span>`).join('')}
            </div>
        `;
        picker.style.cssText = `
            position: absolute;
            bottom: 50px;
            right: 10px;
            background: white;
            border-radius: 12px;
            padding: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: grid;
            grid-template-columns: repeat(5, 1fr);
            gap: 8px;
            z-index: 100;
        `;
        input.parentNode.appendChild(picker);
        
        picker.querySelectorAll('.emoji').forEach(span => {
            span.addEventListener('click', () => {
                input.value += span.textContent;
                picker.remove();
            });
        });
        
        setTimeout(() => picker.remove(), 5000);
    }
    
    // Friend Requests (Add to Online Friends)
    loadFriendRequests() {
        // Simulate API call
        const requests = ['Anna Smith', 'Bob Lee', 'Cara Green'];
        // Update sidebar dynamically
        const friendsSection = document.querySelector('.online-friends');
        const requestsHtml = `
            <div class="friend-requests">
                <h4> Friend Requests </h4>
                ${requests.map(name => `
                    <div class="request-item">
                        <img src="https://via.placeholder.com/40" alt="${name}">
                        <span>${name}</span>
                        <div>
                            <button class="accept-btn">Accept</button>
                            <button class="decline-btn">Decline</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        friendsSection.insertAdjacentHTML('afterend', requestsHtml);
    }
    
    // Initialize new features
    initAdvancedFeatures() {
        this.setupInfiniteScroll();
        this.loadFriendRequests();
        
        // Emoji buttons (add to post input, comments)
        const postInput = document.getElementById('postInput');
        postInput.insertAdjacentHTML('afterend', '<i class="fas fa-smile emoji-trigger" style="position: absolute; right: 50px; top: 50%; transform: translateY(-50%); cursor: pointer; color: #65676b;"></i>');
        postInput.parentNode.style.position = 'relative';
        document.querySelector('.emoji-trigger').addEventListener('click', () => this.showEmojiPicker(postInput));
        
        // Dark mode in profile dropdown
        const profileDropdown = document.getElementById('profileDropdown');
        profileDropdown.insertAdjacentHTML('beforeend', '<a href="#" class="dropdown-item" id="darkModeToggle"><i class="fas fa-moon"></i> Toggle Dark Mode</a>');
        document.getElementById('darkModeToggle').addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleDarkMode();
        });
        
        // Load saved theme
        if (localStorage.getItem('darkMode') === 'true') {
            this.toggleDarkMode();
        }
        
        // Update switchSection to use new renders
        const originalSwitch = this.switchSection;
        this.switchSection = (section) => {
            document.querySelectorAll('.sidebar-btn').forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            switch(section) {
                case 'feed':
                    this.loadInitialPosts();
                    break;
                case 'stories':
                    this.renderStories();
                    break;
                case 'groups':
                    this.renderGroups();
                    break;
                case 'marketplace':
                    this.renderMarketplace();
                    break;
                case 'events':
                    this.renderEvents();
                    break;
            }
        };
    }
}

// Initialize App
const app = new ConnectSphereApp();
app.initAdvancedFeatures();

// Real-time simulation (every 30s add notification)
setInterval(() => {
    app.notifications.unshift({
        id: Date.now(),
        user: 'Random User',
        action: 'reacted to your post with 🔥',
        time: 'Just now',
        read: false
    });
    app.updateNotificationsCount();
}, 30000);

// Color Palette Toggle
document.getElementById('colorToggle').addEventListener('click', () => {
    const palette = document.querySelector('.color-palette-demo');
    palette.style.display = palette.style.display === 'block' ? 'none' : 'block';
});

document.querySelectorAll('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', (e) => {
        const color = e.target.dataset.color;
        document.documentElement.style.setProperty('--primary-blue', color);
        app.showToast('Accent color updated! 🌈', 1500, 'success');
        document.querySelector('.color-palette-demo').style.display = 'none';
    });
});
