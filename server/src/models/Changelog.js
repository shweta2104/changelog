import mongoose from 'mongoose';

const changelogSchema = new mongoose.Schema({

    title:{type:String, required:[true,'title is required'],trim:true,},
    slug:{type:String, required:true, unique:true, lowercase:true, trim:true,},
    category:{type:String, enum:["#New","#Improved","#Fixed"],required:true,default:"#New",},
    contentMarkdown:{type:String, required:[true,'Content is required'],},
    coverImage:{type:String, default:"",},
    status:{type:String, enum:["Draft","Published"],default:"Draft",},
    publishedAt: {type:Date, default:null,},
    author:{type:mongoose.Schema.Types.ObjectId, ref:"User",},
},
{
    timestamps:true,
    collection:"changelogs",
});

changelogSchema.pre("save",function(){
    if(this.status === "Published" && !this.publishedAt){
        this.publishedAt = new Date();
    }
});

export default mongoose.model('Changelog', changelogSchema);