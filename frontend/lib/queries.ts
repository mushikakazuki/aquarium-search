import { gql } from '@apollo/client';

export const AQUARIUMS_QUERY = gql`
  query Aquariums(
    $search: String
    $prefecture: String
    $tagId: ID
    $isJazaMember: Boolean
    $sort: AquariumSort
    $page: Int
  ) {
    aquariums(
      search: $search
      prefecture: $prefecture
      tagId: $tagId
      isJazaMember: $isJazaMember
      sort: $sort
      page: $page
    ) {
      data {
        id
        name
        prefecture
        description
        image_url
        is_jaza_member
        admission_fee_adult
        average_rating
        review_count
        tags {
          id
          name
        }
      }
      paginatorInfo {
        currentPage
        lastPage
        total
      }
    }
  }
`;

export const AQUARIUM_QUERY = gql`
  query Aquarium($id: ID!) {
    aquarium(id: $id) {
      id
      name
      prefecture
      city
      address
      description
      opening_hours
      admission_fee_adult
      admission_fee_child
      annual_pass_fee
      official_url
      image_url
      access_info
      is_jaza_member
      annual_visitors
      water_volume
      stay_minutes
      indoor_rate
      average_rating
      review_count
      tags {
        id
        name
      }
      shows {
        id
        name
        start_time
        duration_minutes
        location
      }
      reviews {
        id
        rating
        comment
        created_at
        user {
          id
          name
        }
      }
    }
  }
`;

export const TAGS_QUERY = gql`
  query Tags {
    tags {
      id
      name
    }
  }
`;

export const ME_QUERY = gql`
  query Me {
    me {
      id
      name
      email
      is_admin
      favorites {
        id
        type
        aquarium {
          id
          name
          prefecture
          image_url
          average_rating
        }
      }
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        name
        email
        is_admin
      }
    }
  }
`;

export const REGISTER_MUTATION = gql`
  mutation Register($name: String!, $email: String!, $password: String!) {
    register(name: $name, email: $email, password: $password) {
      token
      user {
        id
        name
        email
        is_admin
      }
    }
  }
`;

export const LOGOUT_MUTATION = gql`
  mutation Logout {
    logout
  }
`;

export const CREATE_REVIEW_MUTATION = gql`
  mutation CreateReview($aquarium_id: ID!, $rating: Int!, $comment: String) {
    createReview(aquarium_id: $aquarium_id, rating: $rating, comment: $comment) {
      id
    }
  }
`;

export const UPDATE_REVIEW_MUTATION = gql`
  mutation UpdateReview($id: ID!, $rating: Int, $comment: String) {
    updateReview(id: $id, rating: $rating, comment: $comment) {
      id
    }
  }
`;

export const DELETE_REVIEW_MUTATION = gql`
  mutation DeleteReview($id: ID!) {
    deleteReview(id: $id) {
      id
    }
  }
`;

export const TOGGLE_FAVORITE_MUTATION = gql`
  mutation ToggleFavorite($aquarium_id: ID!, $type: FavoriteType!) {
    toggleFavorite(aquarium_id: $aquarium_id, type: $type)
  }
`;

export const CREATE_CORRECTION_REQUEST_MUTATION = gql`
  mutation CreateCorrectionRequest($aquarium_id: ID!, $field_name: String!, $content: String!) {
    createCorrectionRequest(aquarium_id: $aquarium_id, field_name: $field_name, content: $content) {
      id
      status
    }
  }
`;

export const CORRECTION_REQUESTS_QUERY = gql`
  query CorrectionRequests($status: String, $page: Int) {
    correctionRequests(status: $status, page: $page) {
      data {
        id
        field_name
        content
        status
        admin_note
        created_at
        user {
          id
          name
        }
        aquarium {
          id
          name
        }
      }
      paginatorInfo {
        currentPage
        lastPage
        total
      }
    }
  }
`;

export const APPROVE_CORRECTION_REQUEST_MUTATION = gql`
  mutation ApproveCorrectionRequest($id: ID!, $status: String!, $admin_note: String) {
    approveCorrectionRequest(id: $id, status: $status, admin_note: $admin_note) {
      id
      status
    }
  }
`;

export const CREATE_AQUARIUM_MUTATION = gql`
  mutation CreateAquarium($input: CreateAquariumInput!) {
    createAquarium(input: $input) {
      id
    }
  }
`;

export const UPDATE_AQUARIUM_MUTATION = gql`
  mutation UpdateAquarium($id: ID!, $input: UpdateAquariumInput!) {
    updateAquarium(id: $id, input: $input) {
      id
    }
  }
`;

export const DELETE_AQUARIUM_MUTATION = gql`
  mutation DeleteAquarium($id: ID!) {
    deleteAquarium(id: $id) {
      id
    }
  }
`;
