import postService from '../services/post.service';

class PostController {
    async createPost(req, res, next) {
        try {
            const post = await postService.createPost(req.params.author, req.body);
            return res.status(201).json(post);
        } catch (error) {
            return next(error);
        }
    }

    async getPostById(req, res, next) {
        try {
            const post = await postService.getPost(req.body);
            return res.status(201).json(post);
        } catch (error) {
            return next(error);
        }
    }

    async deletePost(req, res, next) {
        //TODO handle service post deletion
        throw new Error('Not implemented');
    }

    async addLike(req, res, next) {
        //TODO handle service like addition
        throw new Error('Not implemented');
    }

    async getPostsByAuthor(req, res, next) {
        //TODO handle service posts retrieval by Author
        throw new Error('Not implemented');
    }

    async addComment(req, res, next) {
        //TODO handle service comment addition
        throw new Error('Not implemented');
    }

    async getPostsByTags(req, res, next) {
        //TODO handle service post retrieval by Tags
        throw new Error('Not implemented');
    }

    async getPostByTags(req, res, next) {
        //TODO handle service posts retrieval by Tags
        throw new Error('Not implemented');
    }

    async getPostByPeriod(req, res, next) {
        //TODO handle service posts retrieval by Period
        throw new Error('Not implemented');
    }

    async updatePost(req, res, next) {
        //TODO handle service post update
        throw new Error('Not implemented');
    }
}

export default new PostController();