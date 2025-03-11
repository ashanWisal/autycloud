import BaseApi from "./_baseapi";
export default class ArticleApi extends BaseApi{
    baseUrl:string="articles/"
    getUniqueFiledVlue:any
    constructor(){
        super()
    }

    async getAllArticle(){
        const data = await ArticleApi.get(`${this.baseUrl}publishedautyarticles`)
        return data
        
    }
    async getSingleArticle(url_name: string) {
        const data = await ArticleApi.get(`${this.baseUrl}singleArticle/${url_name}`)
        return data
      }
}
 