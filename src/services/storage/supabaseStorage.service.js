class SupabaseStorage {

    async upload(file) {

        throw new Error(
            "Supabase Upload Not Implemented"
        );

    }

    async delete(filePath) {

        throw new Error(
            "Supabase Delete Not Implemented"
        );

    }

    getPublicUrl(filePath) {

        return filePath;

    }

}

export default new SupabaseStorage();